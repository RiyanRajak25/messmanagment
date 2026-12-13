export const CentralLedger = {
  // Derived Central Store Stock calculation from the ledger
  getCentralStock(): DerivedStock[] {
    const items = db.items;
    const txs = db.stockTransactions;
    const balanceByItem = new Map<string, { quantity: number; lastReceived?: string }>();

    for (const tx of txs) {
      const balance = balanceByItem.get(tx.item_id) || { quantity: 0 };
      if (tx.destination === 'central_store') {
        balance.quantity += tx.quantity;
        if (!balance.lastReceived || new Date(tx.created_at) > new Date(balance.lastReceived)) {
          balance.lastReceived = tx.created_at;
        }
      }
      if (tx.source === 'central_store') {
        balance.quantity -= tx.quantity;
      }
      balanceByItem.set(tx.item_id, balance);
    }

    return items.map((item) => {
      // Stock = (receipts to central_store) - (issues from central_store) - (adjustments from central_store)
      const balance = balanceByItem.get(item.id);
      const qty = balance?.quantity || 0;
      const lastReceived = balance?.lastReceived;

      // Determine days left roughly based on threshold (or fallback)
      const avgDailyUse = Math.max(1, item.reorder_threshold / 10);
      const daysOfStockLeft = Math.max(0, Math.round(qty / avgDailyUse));

      let status: 'fresh' | 'adequate' | 'low' | 'expiring' = 'fresh';
      if (qty <= item.reorder_threshold * 0.5) {
        status = 'low';
      } else if (qty <= item.reorder_threshold) {
        status = 'adequate';
      }

      // Check shelf life vs receipt
      if (lastReceived) {
        const receivedDate = new Date(lastReceived).getTime();
        const expiryDate = receivedDate + item.shelf_life_days * 24 * 60 * 60 * 1000;
        const daysToExpiry = Math.round((expiryDate - Date.now()) / (24 * 60 * 60 * 1000));
        if (daysToExpiry <= 3) {
          status = 'expiring';
        }
      }

      return {
        item_id: item.id,
        item,
        quantity_on_hand: Math.max(0, Number(qty.toFixed(2))),
        days_of_stock_left: daysOfStockLeft,
        status,
        last_received_at: lastReceived,
      };
    });
  },
};

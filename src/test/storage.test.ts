import { beforeEach, describe, expect, it } from 'vitest';
import { Item, StockTransaction } from '../types';
import { StorageEngine } from '../mocks/storage';

const item: Item = {
  id: 'item-rice',
  name: 'Rice',
  unit: 'kg',
  category: 'Grains & Cereals',
  reorder_threshold: 100,
  shelf_life_days: 365,
  approx_unit_cost: 50,
  created_at: '2026-01-01T00:00:00.000Z',
};

function transaction(
  id: string,
  source: StockTransaction['source'],
  destination: StockTransaction['destination'],
  quantity: number,
  messId?: string
): StockTransaction {
  return {
    id,
    type: destination === 'waste' ? 'adjustment' : source === 'vendor' ? 'receipt' : 'issue',
    item_id: item.id,
    quantity,
    source,
    destination,
    mess_id: messId,
    created_by: 'user-storekeeper',
    created_at: '2026-06-01T00:00:00.000Z',
  };
}

describe('derived stock calculations', () => {
  beforeEach(() => {
    StorageEngine.reset();
    const data = StorageEngine.getData();
    data.items = [item];
    data.stockTransactions = [];
    data.consumptionRecords = [];
  });

  it('aggregates central store balances from the transaction ledger', () => {
    const data = StorageEngine.getData();
    data.stockTransactions = [
      transaction('receipt-1', 'vendor', 'central_store', 100),
      transaction('issue-1', 'central_store', 'mess', 30, 'mess-1'),
      transaction('adjustment-1', 'central_store', 'waste', 5),
    ];

    const [stock] = StorageEngine.getCentralStock();
    expect(stock.quantity_on_hand).toBe(65);
    expect(stock.status).toBe('adequate');
  });

  it('aggregates only the selected mess receipts and consumption', () => {
    const data = StorageEngine.getData();
    data.stockTransactions = [
      transaction('issue-1', 'central_store', 'mess', 100, 'mess-1'),
      transaction('issue-2', 'central_store', 'mess', 50, 'mess-2'),
    ];
    data.consumptionRecords = [
      {
        id: 'consumption-1',
        mess_id: 'mess-1',
        item_id: item.id,
        date: '2026-06-01',
        quantity_used: 10,
        headcount: 20,
        recorded_by: 'user-manager',
        created_at: '2026-06-01T00:00:00.000Z',
      },
    ];

    const [stock] = StorageEngine.getMessStock('mess-1');
    expect(stock.quantity_on_hand).toBe(90);
  });
});

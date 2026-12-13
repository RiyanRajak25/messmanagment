import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { runtimeConfig } from './config/runtime';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60,
      retry: 1,
    },
  },
});

async function prepareApp() {
  if (runtimeConfig.useMockApi) {
    const { worker } = await import('./mocks/browser');
    await worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js',
      },
    });
    console.info('[HIMRASAD] Development mock API enabled.');
  }
}

function renderStartupError(error: unknown) {
  console.error('[HIMRASAD] Application startup failed.', error);
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = '<main role="alert" style="font-family: sans-serif; margin: 3rem auto; max-width: 40rem; padding: 1rem;"><h1>Unable to start the application</h1><p>Refresh the page. If the problem continues, contact your system administrator.</p></main>';
  }
}

prepareApp().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </React.StrictMode>
  );
}).catch(renderStartupError);

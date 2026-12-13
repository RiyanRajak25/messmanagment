interface RuntimeEnvironment {
  DEV: boolean;
  VITE_USE_MOCK_API?: string;
  VITE_API_BASE_URL?: string;
}

export function resolveRuntimeConfig(env: RuntimeEnvironment) {
  const apiBaseUrl = env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') || '/api';

  return {
    apiBaseUrl,
    useMockApi: env.VITE_USE_MOCK_API === 'true' || (env.DEV && env.VITE_USE_MOCK_API !== 'false'),
  };
}

export const runtimeConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') || '/api',
  useMockApi:
    import.meta.env.VITE_USE_MOCK_API === 'true' ||
    (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK_API !== 'false'),
};

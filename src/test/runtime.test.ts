import { describe, expect, it } from 'vitest';
import { resolveRuntimeConfig } from '../config/runtime';

describe('runtime configuration', () => {
  it('uses the mock API by default in development but not production', () => {
    expect(resolveRuntimeConfig({ DEV: true }).useMockApi).toBe(true);
    expect(resolveRuntimeConfig({ DEV: false }).useMockApi).toBe(false);
  });

  it('allows explicit mock API overrides and normalizes the API base URL', () => {
    expect(resolveRuntimeConfig({ DEV: true, VITE_USE_MOCK_API: 'false' }).useMockApi).toBe(false);
    expect(resolveRuntimeConfig({ DEV: false, VITE_USE_MOCK_API: 'true' }).useMockApi).toBe(true);
    expect(resolveRuntimeConfig({ DEV: false, VITE_API_BASE_URL: 'https://api.example.test/v1///' }).apiBaseUrl)
      .toBe('https://api.example.test/v1');
  });
});

import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { api } from '../api/client';
import { AppUser } from '../types';

const demoUser: AppUser = {
  id: 'user-admin',
  name: 'Admin User',
  email: 'admin@example.test',
  role: 'administrator',
  is_active: true,
  created_at: '2026-01-01T00:00:00.000Z',
};

function AuthProbe() {
  const { isAuthenticated, role, login, logout } = useAuth();

  return (
    <div>
      <span>{isAuthenticated ? role : 'signed out'}</span>
      <button onClick={() => void login(demoUser.email, 'demo-password')}>Sign in</button>
      <button onClick={() => logout()}>Sign out</button>
    </div>
  );
}

describe('authentication session lifecycle', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('does not silently sign in on initial render', () => {
    const login = vi.spyOn(api.auth, 'login');
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AuthProbe />
        </AuthProvider>
      </QueryClientProvider>
    );

    expect(screen.getByText('signed out')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it('clears cached server data when the authenticated identity changes or signs out', async () => {
    vi.spyOn(api.auth, 'login').mockResolvedValue({
      user: demoUser,
      token: 'test-token',
      role: demoUser.role,
    });
    const queryClient = new QueryClient();
    queryClient.setQueryData(['messes'], [{ id: 'restricted-data' }]);

    render(
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AuthProbe />
        </AuthProvider>
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByText('Sign in'));
    await waitFor(() => expect(screen.getByText('administrator')).toBeInTheDocument());
    expect(queryClient.getQueryData(['messes'])).toBeUndefined();

    queryClient.setQueryData(['messes'], [{ id: 'restricted-data' }]);
    fireEvent.click(screen.getByText('Sign out'));
    await waitFor(() => expect(screen.getByText('signed out')).toBeInTheDocument());
    expect(queryClient.getQueryData(['messes'])).toBeUndefined();
  });
});

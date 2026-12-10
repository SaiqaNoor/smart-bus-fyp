import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { AuthState, Role, User } from '../types';

const STORAGE_KEY = 'sbt_auth';

function load(): Pick<AuthState, 'user' | 'token'> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore corrupt storage */
  }
  return { user: null, token: null };
}

function save(user: User | null, token: string | null) {
  try {
    if (user && token) localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
}

/**
 * MOCK login. Replace the body with a real call to POST /api/auth/login
 * once the backend is ready. The role returned by the server decides
 * which interface the user gets.
 */
export const login = createAsyncThunk<
  { user: User; token: string },
  { email: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ email, password }, { rejectWithValue }) => {
  await new Promise((r) => setTimeout(r, 600));
  if (!email || password.length < 4) return rejectWithValue('Invalid email or password');

  // Demo only: "driver@..." / "admin@..." emails get those roles.
  const role: Role = email.startsWith('driver')
    ? 'driver'
    : email.startsWith('admin')
      ? 'admin'
      : 'student';

  return {
    token: 'mock-jwt-token',
    user: {
      id: 'u-1',
      name: email.split('@')[0].replace(/\W+/g, ' ') || 'Student',
      email,
      role,
    },
  };
});

const persisted = load();

const initialState: AuthState = {
  user: persisted.user,
  token: persisted.token,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      save(null, null);
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'idle';
        state.user = action.payload.user;
        state.token = action.payload.token;
        save(action.payload.user, action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Login failed';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

import {
  getUserApi,
  loginUserApi,
  logoutApi,
  registerUserApi,
  updateUserApi,
  TRegisterData,
  TLoginData
} from '@api';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TUser } from '@utils-types';
import { deleteCookie, setCookie } from '../../utils/cookie';

interface TUserState {
  isAuthChecked: boolean;
  isAuthenticated: boolean;
  isSuccessRegistrarion: boolean;
  user: TUser | null;
  loading: boolean;
  error: string | null;
}

const initialState: TUserState = {
  isAuthChecked: false,
  isAuthenticated: false,
  isSuccessRegistrarion: false,
  user: null,
  loading: false,
  error: null
};

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (data: TLoginData, { rejectWithValue }) => {
    const response = await loginUserApi(data);
    if (response?.accessToken) {
      setCookie('accessToken', response.accessToken, { expires: 7 * 86400 });
      console.log(response.accessToken);
    }
    localStorage.setItem('refreshToken', response.refreshToken);
    return response.user;
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (data: TRegisterData, { rejectWithValue }) => {
    const response = await registerUserApi(data);
    if (response?.accessToken) {
      setCookie('accessToken', response.accessToken, { expires: 7 * 86400 });
    }
    localStorage.setItem('refreshToken', response.refreshToken);
    return response.user;
  }
);

export const updateUser = createAsyncThunk(
  'auth/updateUser',
  async (data: Partial<TRegisterData>) => await updateUserApi(data)
);

export const getUser = createAsyncThunk(
  'auth/getUser',
  async () => await getUserApi()
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    await logoutApi();
    localStorage.removeItem('refreshToken');
    deleteCookie('accessToken');
    return null;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    authCheck: (state) => {
      state.isAuthChecked = true;
    }
  },
  selectors: {
    selectAuthChecked: (sliceState) => sliceState.isAuthChecked,
    selectAuthenticated: (sliceState) => sliceState.isAuthenticated,
    selectSuccessRegistrarion: (sliceState) => sliceState.isSuccessRegistrarion,
    selectUser: (sliceState) => sliceState.user,
    selectUserIsLoading: (sliceState) => sliceState.loading,
    selectUserError: (sliceState) => sliceState.error
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.user = null;
        state.loading = true;
        state.isAuthenticated = false;
        state.isAuthChecked = false;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.user = null;
        state.loading = false;
        state.isAuthenticated = false;
        state.isAuthChecked = true;
        if (action.error.message != undefined) {
          state.error = action.error.message;
        } else {
          state.error = 'Произошла неопознанная ошибка!';
        }
        state.isSuccessRegistrarion = false;
      })
      .addCase(registerUser.pending, (state) => {
        state.user = null;
        state.loading = true;
        state.isAuthenticated = false;
        state.isAuthChecked = false;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
        state.error = null;
        state.isSuccessRegistrarion = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.user = null;
        state.loading = false;
        state.isAuthenticated = false;
        state.isAuthChecked = true;
        if (action.error.message != undefined) {
          state.error = action.error.message;
        } else {
          state.error = 'Произошла неопознанная ошибка!';
        }
        state.isSuccessRegistrarion = false;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.loading = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthChecked = true;
        if (action.error.message != undefined) {
          state.error = action.error.message;
        } else {
          state.error = 'Произошла неопознанная ошибка!';
        }
      })
      .addCase(getUser.pending, (state) => {
        state.user = null;
        state.loading = true;
        state.isAuthenticated = false;
        state.isAuthChecked = false;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.loading = false;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.user = null;
        state.loading = false;
        state.isAuthenticated = false;
        state.isAuthChecked = true;
        if (action.error.message != undefined) {
          state.error = action.error.message;
        } else {
          state.error = 'Произошла неопознанная ошибка!';
        }
        state.isSuccessRegistrarion = false;
      })
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.isAuthChecked = false;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.user = null;
        state.loading = false;
        state.isAuthChecked = true;
        state.isAuthenticated = false;
        state.error = null;
        state.isSuccessRegistrarion = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.user = null;
        state.loading = false;
        state.isAuthenticated = false;
        state.isAuthChecked = true;
        if (action.error.message != undefined) {
          state.error = action.error.message;
        } else {
          state.error = 'Произошла неопознанная ошибка!';
        }
        state.isSuccessRegistrarion = false;
      });
  }
});

export const {
  selectAuthChecked,
  selectAuthenticated,
  selectSuccessRegistrarion,
  selectUser,
  selectUserIsLoading,
  selectUserError
} = userSlice.selectors;

export const { authCheck } = userSlice.actions;

export default userSlice.reducer;

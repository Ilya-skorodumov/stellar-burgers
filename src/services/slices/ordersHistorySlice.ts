import { getOrdersApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';

interface TOrdersHistoryState {
  order: TOrder[];
  loading: boolean;
  error: string | null;
}

const initialState: TOrdersHistoryState = {
  order: [],
  loading: false,
  error: null
};

export const ordersHistory = createAsyncThunk(
  'ordersHistory',
  async () => await getOrdersApi()
);

const ordersHistorySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {},
  selectors: {
    selectHistoryLoading: (sliceState) => sliceState.loading,
    selectHistoryError: (sliceState) => sliceState.error,
    selectOrdersHistory: (sliceState) => sliceState.order
  },
  extraReducers: (builder) => {
    builder
      .addCase(ordersHistory.pending, (state) => {
        state.order = [];
        state.loading = true;
        state.error = null;
      })
      .addCase(ordersHistory.fulfilled, (state, action) => {
        state.order = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(ordersHistory.rejected, (state, action) => {
        state.order = []; // ИИ посоветовал оставлять данные в стейти и не обнулять их, но я пожалуй оставлю обнуление.
        state.loading = false;
        state.error = 'Не удалось загрузить историю заказов';
      });
  }
});

export const { selectHistoryLoading, selectHistoryError, selectOrdersHistory } =
  ordersHistorySlice.selectors;
export default ordersHistorySlice.reducer;

import { getOrdersApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';

interface TOrdersHistoryState {
  orders: TOrder[];
  loading: boolean;
  error: string | null;
}

const initialState: TOrdersHistoryState = {
  orders: [],
  loading: false,
  error: null
};

export const fetchOrdersHistory = createAsyncThunk(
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
    selectOrdersHistory: (sliceState) => sliceState.orders
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrdersHistory.pending, (state) => {
        state.orders = [];
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersHistory.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchOrdersHistory.rejected, (state, action) => {
        state.orders = [];
        state.loading = false;
        state.error = 'Не удалось загрузить историю заказов';
      });
  }
});

export const { selectHistoryLoading, selectHistoryError, selectOrdersHistory } =
  ordersHistorySlice.selectors;
export default ordersHistorySlice.reducer;

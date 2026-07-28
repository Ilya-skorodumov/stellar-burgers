import { getFeedsApi, getOrderByNumberApi } from '@api';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';

interface TfeedTotal {
  total: number;
  totalToday: number;
}

interface TFeedsState {
  orders: TOrder[];
  orderData: TOrder | null;
  feedTotal: TfeedTotal;
  loading: boolean;
  error: string | null;
}

const feedsTotals: TfeedTotal = {
  total: 0,
  totalToday: 0
};

const initialState: TFeedsState = {
  orders: [],
  orderData: null,
  feedTotal: feedsTotals,
  loading: false,
  error: null
};

export const fetchFeeds = createAsyncThunk('feed/getFeeds', async () => {
  const feedsAPI = await getFeedsApi();
  return feedsAPI;
});

export const fetchOrdersByNumber = createAsyncThunk(
  'order/getOrdersByNumber',
  async (number: number) => {
    const orderByNumberApi = await getOrderByNumberApi(number);
    return orderByNumberApi;
  }
);

const FeedsSlice = createSlice({
  name: 'feeds',
  initialState,
  reducers: {},
  selectors: {
    selectFeeds: (sliceState) => sliceState.orders,
    selectFeedsTotal: (sliceState) => sliceState.feedTotal,
    selectOrderData: (sliceState) => sliceState.orderData,
    selectFeedsIsLoading: (sliceState) => sliceState.loading,
    selectFeedsError: (sliceState) => sliceState.error
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeeds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeeds.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.orders;
        state.feedTotal.total = action.payload.total;
        state.feedTotal.totalToday = action.payload.totalToday;
      })
      .addCase(fetchFeeds.rejected, (state, action) => {
        state.orders = [];
        state.loading = false;
        state.error = 'Не удалось загрузить ленту заказов';
      })
      .addCase(fetchOrdersByNumber.pending, (state) => {
        state.orderData = null;
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersByNumber.fulfilled, (state, action) => {
        state.orderData = action.payload.orders[0];
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchOrdersByNumber.rejected, (state, action) => {
        state.orderData = null;
        state.loading = false;
        state.error = 'Не удалось загрузить заказ';
      });
  }
});

export const {
  selectFeeds,
  selectFeedsTotal,
  selectOrderData,
  selectFeedsIsLoading,
  selectFeedsError
} = FeedsSlice.selectors;

export default FeedsSlice.reducer;

import { orderBurgerApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';

interface TOrderState {
  order: TOrder | null;
  loading: boolean;
  error: string | null;
  orderSuccess: boolean;
}

const initialState: TOrderState = {
  order: null,
  loading: false,
  error: null,
  orderSuccess: false
};

export const orderBurger = createAsyncThunk(
  'order',
  async (ingredients: string[]) => await orderBurgerApi(ingredients)
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    removeOrder: (state) => {
      state.order = null;
    }
  },
  selectors: {
    selectOrderLoading: (sliceState) => sliceState.loading,
    selectOrderError: (sliceState) => sliceState.error,
    selectOrder: (sliceState) => sliceState.order,
    selectOrderSuccess: (sliceState) => sliceState.orderSuccess
  },
  extraReducers: (builder) => {
    builder
      .addCase(orderBurger.pending, (state) => {
        state.order = null;
        state.loading = true;
        state.orderSuccess = false;
        state.error = null;
      })
      .addCase(orderBurger.fulfilled, (state, action) => {
        const newOrder = action.payload.order;
        state.order = {
          _id: newOrder._id,
          status: newOrder.status,
          name: newOrder.name,
          createdAt: newOrder.createdAt,
          updatedAt: newOrder.updatedAt,
          number: newOrder.number,
          ingredients: action.meta.arg
        };
        state.loading = false;
        state.orderSuccess = true;
        state.error = null;
      })
      .addCase(orderBurger.rejected, (state, action) => {
        state.order = null;
        state.loading = false;
        state.orderSuccess = false;
        state.error = 'Не удалось создать заказ';
      });
  }
});

export const {
  selectOrderLoading,
  selectOrderError,
  selectOrder,
  selectOrderSuccess
} = orderSlice.selectors;

export const { removeOrder } = orderSlice.actions;

export default orderSlice.reducer;

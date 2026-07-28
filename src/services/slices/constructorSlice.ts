import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { TConstructorIngredient, TIngredient } from '@utils-types';

export interface IConstructorState {
  bun: TConstructorIngredient | null;
  constructorIngredients: TConstructorIngredient[];
}

const initialState: IConstructorState = {
  bun: null,
  constructorIngredients: []
};

const constructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addIngredient: {
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        const ingredient = action.payload;
        if (ingredient.type === 'bun') {
          state.bun = ingredient; // Заменяем булку на новую выбранную
        } else {
          state.constructorIngredients.push(ingredient);
        }
      },
      prepare: (item: TIngredient) => ({
        payload: {
          ...item,
          id: nanoid()
        }
      })
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.constructorIngredients = state.constructorIngredients.filter(
        (item) => item.id !== id
      );
      if (state.bun?.id === id) {
        state.bun = null;
      }
    },
    clearConstructor: (state) => {
      state.constructorIngredients = [];
      state.bun = null;
    },
    moveIngredient: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      const { from, to } = action.payload;
      if (from >= 0 && to < state.constructorIngredients.length) {
        const [movedItem] = state.constructorIngredients.splice(from, 1);
        state.constructorIngredients.splice(to, 0, movedItem);
      }
    }
  },
  selectors: {
    getIngredients: (sliceState) => sliceState.constructorIngredients,
    getBun: (sliceState) => sliceState.bun
  }
});

export const { getIngredients, getBun } = constructorSlice.selectors;

export const {
  addIngredient,
  removeIngredient,
  clearConstructor,
  moveIngredient
} = constructorSlice.actions;

export default constructorSlice.reducer;

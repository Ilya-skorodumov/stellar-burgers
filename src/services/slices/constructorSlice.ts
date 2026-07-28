import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { TConstructorIngredient, TIngredient } from '@utils-types';

export interface IConstructorState {
  bun: TConstructorIngredient | null;
  constructorIngredient: TConstructorIngredient[];
}

const initialState: IConstructorState = {
  bun: null,
  constructorIngredient: []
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
          state.constructorIngredient.push(ingredient);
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
      state.constructorIngredient = state.constructorIngredient.filter(
        (item) => item.id !== id
      );
      if (state.bun?.id === id) {
        state.bun = null;
      }
    },
    clearConstructor: (state) => {
      state.constructorIngredient = [];
      state.bun = null;
    },
    moveIngredient: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      const { from, to } = action.payload;
      if (from >= 0 && to < state.constructorIngredient.length) {
        const [movedItem] = state.constructorIngredient.splice(from, 1);
        state.constructorIngredient.splice(to, 0, movedItem);
      }
    }
  },
  selectors: {
    getIngredients: (sliceState) => sliceState.constructorIngredient,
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

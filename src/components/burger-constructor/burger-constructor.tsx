import { FC, useMemo } from 'react';
import { TConstructorIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useDispatch, useSelector } from '../../services/store';
import {
  getBun,
  getIngredients,
  clearConstructor
} from '../../services/slices/constructorSlice';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { selectUser } from '../../services/slices/userSlice';
import {
  selectOrder,
  orderBurger,
  selectOrderLoading,
  removeOrder
} from '../../services/slices/orderSlice';

export const BurgerConstructor: FC = () => {
  /** TODO: взять переменные constructorItems, orderRequest и orderModalData из стора */
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bun = useSelector(getBun);
  const ingredientselector = useSelector(getIngredients);
  const user = useSelector(selectUser);
  const orderModalData = useSelector(selectOrder);

  const constructorItems = {
    bun: bun
      ? {
          id: bun._id,
          name: bun.name,
          image: bun.image,
          price: bun.price || 0
        }
      : null,
    ingredients: ingredientselector
  };

  const ingredientsID = ingredientselector.map((item) => item._id);

  const orderRequest = useSelector(selectOrderLoading);

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest) return;
    if (!user) {
      navigate('/login');
      return;
    }
    const burger = [
      constructorItems.bun.id,
      ...ingredientsID,
      constructorItems.bun.id
    ];
    dispatch(orderBurger(burger));
  };
  const closeOrderModal = () => {
    dispatch(removeOrder()), dispatch(clearConstructor());
  };

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};

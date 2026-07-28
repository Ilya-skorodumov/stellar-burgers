import { useSelector, useDispatch } from '../../services/store';

import styles from './constructor-page.module.css';

import { BurgerConstructor, BurgerIngredients } from '../../components';
import { Preloader } from '../../components/ui';
import { FC } from 'react';
import {
  fetchIngredients,
  selectIngredientsIsLoading,
  selectIngredients,
  selectIngredientsError
} from '../../services/slices/ingredientsSlice';
import { useEffect } from 'react';

//Переносим обработчик ошибки загрузки ингридиентов в модуль конструктора что бы даже при ошибке можно было пользоватся остальными роутами

export const ConstructorPage: FC = () => {
  const dispatch = useDispatch();
  const isIngredientsLoading = useSelector(selectIngredientsIsLoading);
  const ingredients = useSelector(selectIngredients);
  const error = useSelector(selectIngredientsError);

  useEffect(() => {
    if (ingredients.length === 0) {
      dispatch(fetchIngredients());
    }
  }, [dispatch, ingredients.length]);

  return (
    <>
      {isIngredientsLoading ? (
        <Preloader />
      ) : error ? (
        <div className={`${styles.error} text text_type_main-medium pt-4`}>
          {error}
        </div>
      ) : ingredients.length > 0 ? (
        <main className={styles.containerMain}>
          <h1
            className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}
          >
            Соберите бургер
          </h1>
          <div className={`${styles.main} pl-5 pr-5`}>
            <BurgerIngredients />
            <BurgerConstructor />
          </div>
        </main>
      ) : (
        <div
          className={`${styles.titleingridien} text text_type_main-medium pt-4`}
        >
          Нет ингредиентов
        </div>
      )}
    </>
  );
};

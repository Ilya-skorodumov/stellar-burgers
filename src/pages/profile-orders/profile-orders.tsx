import { ProfileOrdersUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { FC, useEffect } from 'react';
import { Preloader } from '@ui';
import {
  selectOrdersHistory,
  fetchOrdersHistory,
  selectHistoryLoading
} from '../../services/slices/ordersHistorySlice';

import { useDispatch, useSelector } from '../../services/store';

export const ProfileOrders: FC = () => {
  /** TODO: взять переменную из стора */
  const orders: TOrder[] = useSelector(selectOrdersHistory);
  const isLoading = useSelector(selectHistoryLoading);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchOrdersHistory());
  }, [dispatch]);

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return <ProfileOrdersUI orders={orders} />;
};

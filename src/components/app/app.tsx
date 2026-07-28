import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  Profile,
  ProfileOrders,
  Register,
  NotFound404,
  ResetPassword
} from '@pages';

import styles from './app.module.css';

import { fetchIngredients } from '../../services/slices/ingredientsSlice';
import { getUser, authCheck } from '../../services/slices/userSlice';
import { AppHeader, Modal, OrderInfo, IngredientDetails } from '@components';
import { getCookie } from '../../utils/cookie';

import {
  Routes,
  Route,
  useLocation,
  useNavigate,
  useParams
} from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from '../../services/store';
import { ProtectedRoute } from '../ProtectedRoute';

const App = () => {
  /** TODO: взять переменные из стора */
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const background = location.state?.background;

  useEffect(() => {
    dispatch(fetchIngredients());
    const hasToken =
      getCookie('accessToken') || localStorage.getItem('refreshToken');
    if (hasToken) {
      dispatch(getUser());
    } else {
      dispatch(authCheck());
    }
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <Routes location={background ?? location}>
        <Route path='/' element={<ConstructorPage />} />
        <Route path='/feed' element={<Feed />} />
        <Route
          path='/login'
          element={
            <ProtectedRoute onlyUnAuth>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path='/register'
          element={
            <ProtectedRoute onlyUnAuth>
              <Register />
            </ProtectedRoute>
          }
        />
        <Route
          path='/forgot-password'
          element={
            <ProtectedRoute onlyUnAuth>
              <ForgotPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path='/reset-password'
          element={
            <ProtectedRoute onlyUnAuth>
              <ResetPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile/orders'
          element={
            <ProtectedRoute>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />
        <Route path='*' element={<NotFound404 />} />
        <Route
          path='/ingredients/:id'
          element={
            <div className={styles.modalPageTitle}>
              <div className={`text text_type_main-large`}>
                Детали ингредиента
              </div>
              <IngredientDetails />
            </div>
          }
        />
        <Route path='/feed/:number' element={<OrderPageWrapper />} />
        <Route
          path='/profile/orders/:number'
          element={
            <ProtectedRoute>
              <OrderPageWrapper />
            </ProtectedRoute>
          }
        />
      </Routes>
      {background && (
        <Routes>
          <Route path='/feed/:number' element={<OrderModalWrapper />} />
          <Route
            path='/profile/orders/:number'
            element={
              <ProtectedRoute>
                <OrderModalWrapper />
              </ProtectedRoute>
            }
          />
          <Route
            path='/ingredients/:id'
            element={
              <Modal title='Детали ингредиента' onClose={() => navigate(-1)}>
                <IngredientDetails />
              </Modal>
            }
          />
        </Routes>
      )}
    </div>
  );
};

const OrderModalWrapper = () => {
  const { number } = useParams<{ number: string }>();
  const navigate = useNavigate();

  return (
    <Modal title={`#${number || ''}`} onClose={() => navigate(-1)}>
      <OrderInfo />
    </Modal>
  );
};

const OrderPageWrapper = () => {
  const { number } = useParams<{ number: string }>();
  const navigate = useNavigate();

  return (
    <div className={styles.modalPageTitle}>
      <h3 className={`text text_type_main-large`}>{`#${number || ''}`}</h3>
      <OrderInfo />
    </div>
  );
};

export default App;

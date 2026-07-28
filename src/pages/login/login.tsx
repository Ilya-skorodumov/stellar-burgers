import { FC, SyntheticEvent, useState, useEffect } from 'react';
import { LoginUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import { useNavigate } from 'react-router-dom';
import {
  loginUser,
  selectUserError,
  selectAuthenticated
} from '../../services/slices/userSlice';

export const Login: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const serverError = useSelector(selectUserError);
  const Authenticated = useSelector(selectAuthenticated);

  useEffect(() => {
    if (Authenticated) {
      navigate('/profile', { replace: true });
    }
  }, [Authenticated, navigate]);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return setError('Не заполнены обязательные поля!');
    //if (password.length < 6) return setError("Пароль должен содержать минимум 6 символов!");
    dispatch(
      loginUser({
        email,
        password
      })
    );
  };

  return (
    <LoginUI
      errorText={error || serverError || ''}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};

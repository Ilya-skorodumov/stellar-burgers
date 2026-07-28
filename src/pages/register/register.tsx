import { FC, SyntheticEvent, useState, useEffect } from 'react';
import { RegisterUI } from '@ui-pages';
import { useDispatch, useSelector } from '../../services/store';
import { useNavigate } from 'react-router-dom';
import {
  registerUser,
  selectUserError,
  selectSuccessRegistrarion
} from '../../services/slices/userSlice';

export const Register: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const serverError = useSelector(selectUserError);
  const isSuccessRegistration = useSelector(selectSuccessRegistrarion);

  useEffect(() => {
    if (isSuccessRegistration) {
      navigate('/profile', { replace: true });
    }
  }, [isSuccessRegistration, navigate]);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    setError('');
    if (!userName || !email || !password)
      return setError('Не заполнены обязательные поля!');
    if (password.length < 6)
      return setError('Пароль должен содержать минимум 6 символов!');
    dispatch(
      registerUser({
        name: userName,
        email,
        password
      })
    );
  };

  return (
    <RegisterUI
      errorText={error || serverError || ''}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};

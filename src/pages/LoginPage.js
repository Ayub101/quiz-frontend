import React, { useState,useEffect } from 'react';
import '../css/LoginPage.css'; // Import CSS for styling
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { loginUser } from '../service/apiCall';
import { getToken } from '../utils/HelperFunctions';
import { login } from '../middleware/authThunk';
import { useSelector, useDispatch } from 'react-redux';
import history from '../utils/history';
import { useNavigate } from 'react-router-dom';
import { isTokenExpired } from '../utils/VerifyJwt';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const {token, userData,loading} = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const UserId = userData.id;
  useEffect(()=>{
    if(token && !isTokenExpired(token) && UserId){
      navigate(`/home/${UserId}`)
    }
  },[token])

  if((token || getToken()) && (!isTokenExpired(token) ||!isTokenExpired(getToken())) && UserId){
    //history.push(`/home/${UserId}`);
    navigate(`/home/${UserId}`)
    //console.log('home')
    //navigate("/home")
    //navigate("/")
  }
  const handleUsernameChange = (event) => {
    setUsername(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleLogin = async(event) => {
    event.preventDefault();
    // Implement your login logic here using username and password
    console.log('Logging in with:', username, password);
    dispatch(login({"email":username,"password": password}));

    //navigate("/")
    // let data = await loginUser({
    //   email:username,
    //   password:password
    // })
    // console.log(data)
    // You might want to make an API call here
  };

  const handleCreateNewUser = () => {
    // Implement navigation or logic to your user creation page/modal
    //console.log('Navigating to create new user page');
    navigate("/create-user")
    // Example: history.push('/register'); if you are using React Router
  };

  // const handleCreatetoken = () => {
  //   // Implement navigation or logic to your user creation page/modal
  //   console.log(token);
  //   console.log(getToken())
  //   // Example: history.push('/register'); if you are using React Router
  // };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={handleUsernameChange}
              required
            />
          </div>
          <div className="form-group password-input-group">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
            <button
              type="button"
              className="password-toggle-button"
              onClick={togglePasswordVisibility}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
        <button onClick={handleCreateNewUser} className="create-user-button">
          Create New User
        </button>
        
      </div>
    </div>
  );
};

export default LoginPage;
// apiCall.js
import axios from 'axios';
import { getTokenSub } from '../utils/VerifyJwt';

const API_BASE_URL = 'http://localhost:8080';

const loginUser = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/user/login`,data );
    return response; 
  } catch (error) {
    console.error('Error during login:', error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
      throw error.response.data; // Throw the error data for the component to handle
    } else if (error.request) {
      console.error('No response received:', error.request);
      throw new Error('No response from server');
    } else {
      console.error('Error setting up the request:', error.message);
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
};

const createUser = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/user/register`,data );
    return response; 
  } catch (error) {
    console.error('Error during API:', error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
      throw error.response.data; // Throw the error data for the component to handle
    } else if (error.request) {
      console.error('No response received:', error.request);
      throw new Error('No response from server');
    } else {
      console.error('Error setting up the request:', error.message);
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
};

const getUser = async(token) =>{
  const email = getTokenSub(token)
  try {
    const response = await axios.get(`${API_BASE_URL}/user/${email}`,{
      headers: {
        Authorization: `Bearer ${token}`,
      } 
  });
    return response; 
  } catch (error) {
    console.error('Error during login:', error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
      throw error.response.data; // Throw the error data for the component to handle
    } else if (error.request) {
      console.error('No response received:', error.request);
      throw new Error('No response from server');
    } else {
      console.error('Error setting up the request:', error.message);
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
}

const getUserQuiz = async(token,userId) =>{
  //const email = getTokenSub(token)
  try {
    const response = await axios.get(`${API_BASE_URL}/quiz/getQuiz`,{
      params: {
        user: userId,
      },
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json', 
      },
  });
    return response; 
  } catch (error) {
    console.error('Error during login:', error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
      throw error.response.data; // Throw the error data for the component to handle
    } else if (error.request) {
      console.error('No response received:', error.request);
      throw new Error('No response from server');
    } else {
      console.error('Error setting up the request:', error.message);
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
}

const getAllQuestion = async(token) =>{
  try {
    const response = await axios.get(`${API_BASE_URL}/questions/getAllQuestion`,{
      headers: {
        Authorization: `Bearer ${token}`,
      } 
  });
    return response; 
  } catch (error) {
    console.error('Error during login:', error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
      throw error.response.data; // Throw the error data for the component to handle
    } else if (error.request) {
      console.error('No response received:', error.request);
      throw new Error('No response from server');
    } else {
      console.error('Error setting up the request:', error.message);
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
}



export { loginUser , getUser,getAllQuestion,getUserQuiz,createUser};
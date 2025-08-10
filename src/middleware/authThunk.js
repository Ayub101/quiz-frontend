import { createAsyncThunk } from '@reduxjs/toolkit'
import { getToken,removeToken,setToken } from '../utils/HelperFunctions';
import { v4 as uuid } from 'uuid'
//import api from '../../services/api';
import { loginUser ,getUser} from '../service/apiCall';
import history from '../utils/history';

export const fetchUserData = createAsyncThunk('auth/fetchUserData', async (_, {rejectWithValue}) => {
    try{
        const accessToken = getToken();
        //api.defaults.headers.Authorization = `Bearer ${accessToken}`;
        const response = await getUser(accessToken)//api.get('/user');
        return [response.data, accessToken];
    }catch(e){
        removeToken();
        return rejectWithValue('');
    }
});

export const login = createAsyncThunk('auth/login', async (payload) => {
    const response = await loginUser(payload)//api.post('/login', payload);
    setToken(response.data);
    //history.push('/home');
    return response.data;
});
export const generateUuid = createAsyncThunk('auth/uuid', async () => {
    const newUuid = uuid()
    return newUuid;
});

export const signOut = createAsyncThunk('auth/signOut', async () => {
    removeToken();
});
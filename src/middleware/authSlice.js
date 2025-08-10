import { createSlice } from '@reduxjs/toolkit'
import {fetchUserData, login, signOut,generateUuid} from './authThunk';
import { getToken } from '../utils/HelperFunctions';

const initialState = {
    token: getToken(),
    loading: false,
    uuid:"",
    userData: {}
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(signOut.fulfilled, (state, action) => {
            state.loading = false;
            state.userData = {};
            state.token = null;
        })
        builder.addCase(login.pending, (state, action) => {
            state.loading = true;
        })
        builder.addCase(login.fulfilled, (state, action) => {
            const accessToken = action.payload;
            state.token = accessToken;
            //state.userData = user;
            state.loading = false;
        })
        builder.addCase(login.rejected, (state, action) => {
            state.loading = false;
        })
        builder.addCase(fetchUserData.pending, (state, action) => {
            state.loading = true;
        })
        builder.addCase(fetchUserData.fulfilled,(state, action)=>{
            const [response,accessToken] = action.payload;
            state.token = accessToken;
            state.userData = response;
            state.loading = false;
        })
        builder.addCase(fetchUserData.rejected,(state,action)=>{
            state.loading = false;
            state.userData = {};
            state.token = null;
        })
        builder.addCase(generateUuid.pending, (state, action) => {
            state.loading = true;
        })
        builder.addCase(generateUuid.fulfilled,(state, action)=>{
            const uuid = action.payload;
            state.uuid = uuid;
            state.loading = false;
        })
        builder.addCase(generateUuid.rejected,(state,action)=>{
            state.loading = false;
            state.userData = {};
            state.token = null;
        })
        // [login.pending]: (state, action) => {
        //     state.loading = true;
        // },
        // [login.fulfilled]: (state, action) => {
        //     const {accessToken, user} = action.payload;
        //     state.token = accessToken;
        //     state.userData = user;
        //     state.loading = false;
        // },
        // [login.rejected]: (state, action) => {
        //     state.loading = false;
        // },
        // [fetchUserData.pending]: (state, action) => {
        //     state.loading = true;
        // },
        // [fetchUserData.fulfilled]: (state, action) => {
        //     const {accessToken, user} = action.payload;
        //     state.token = accessToken;
        //     state.userData = user;
        //     state.loading = false;
        // },
        // [fetchUserData.rejected]: (state, action) => {
        //     state.loading = false;
        //     state.userData = {};
        //     state.token = null;
        // }
    },
})


export const {} = authSlice.actions;

export const authReducer =  authSlice.reducer;

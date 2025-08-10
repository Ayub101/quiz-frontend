//src/utils/HelperFunctions.js
export const getToken = () => {
    return localStorage.getItem('token');
    }
export const removeToken = () => {
    localStorage.removeItem('token');
    }
export const setToken = (val) => {
    localStorage.setItem('token', val);
    }
    
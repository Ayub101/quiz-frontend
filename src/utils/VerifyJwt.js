import {jwtDecode} from 'jwt-decode';

const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    //console.log(decodedToken.exp < currentTime)
    return decodedToken.exp < currentTime;
  } catch (error) {
    console.error('Error decoding token:', error);
    return true;
  }
};

const getTokenSub = (token)=>{
    if (!token) return "Not a Valid Token";
    try {
        const decodedToken = jwtDecode(token);
        return decodedToken.sub;
      } catch (error) {
        console.error('Error decoding token:', error);
        return "Error decoding token:"+error
      }
}

export  {isTokenExpired,getTokenSub};
import React from "react";
import { useSelector } from 'react-redux';
import Loading from "../pages/Loading";

import {
    Outlet,
    Navigate,
} from "react-router-dom";

const PrivateRoutes = () => {
    const {token, loading } = useSelector((state) => state.auth);


    return (
        token ? <Outlet/> : <Navigate to='/login'/>
      );

    // return (
    //     <Route
    //       {...rest}
    //       render={({ location }) =>
    //         token ? (
    //           children
    //         ) : (
    //           <Navigate
    //             to={{
    //               pathname: "/login",
    //               state: { from: location }
    //             }}
    //           />
    //         )
    //       }
    //     />
    //   );
}

export default PrivateRoutes;
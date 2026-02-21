import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {

    const { user, loading } = use(AuthContext)
    const location = useLocation();
    console.log(location)

    if (loading) {
        return <div className='max-w-sm text-center  mx-auto'>
            <span className="loading loading-infinity my-auto w-26 mt-22"></span>
        </div>
    }
 
    if (!user) {
        return <Navigate state={location?.pathname} to='/login'></Navigate>
    }

    return children;
};

export default PrivateRoute;
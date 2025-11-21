import React, { useState } from 'react';
import classes from './App.module.scss'
import { Link, Outlet } from 'react-router-dom';
import { shopRoutes } from '@packages/shared/src/routes/shop'
const Shop: React.FC = () => {

    return (
        <div>
            <h1>SHOP</h1>
            <Link to={shopRoutes.second}> go to second PAGE</Link>
            <Outlet />
        </div>
    )
}

export default Shop;
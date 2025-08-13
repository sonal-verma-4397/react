import React from 'react'
import MyNav from '../components/myNav';
import { Outlet } from 'react-router-dom';

const Dashboard = () => {
    return (
        <>
            <MyNav />
            <div>Dashboard Component</div>
            <Outlet/>

        </>
    )
}

export default Dashboard;
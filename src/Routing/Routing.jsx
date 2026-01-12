import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import HomePage from '../Pages/HomePage'; 
import Dashboard from '../Pages/Dashboard';
import PricingPlan from '../Pages/PricingPlan';
import DetailImagePage from '../Pages/DetailImagePage';
import Login from '../Pages/Login';
import Signup from '../Pages/Signup';
import Member from '../Pages/Member';
import Contactus from '../Pages/Contactus';
import Sidebar from '../Components/Sidebar/Sidebar';
import MemberDetail from '../Pages/MemberDetail';
import Upload from '../Pages/Upload';
import Profile from '../Pages/Profile';
import TermsAndConditions from '../Pages/TermsAndConditions';
import VideoPage from '../Pages/VideoPage';
import Blogs from '../Pages/Blogs';
import BlogsPage1 from '../Pages/BlogsPage1';
import BlogsPage2 from '../Pages/BlogsPage2';
import BlogsPage3 from '../Pages/BlogsPage3';
import BlogsPage4 from '../Pages/BlogsPage4';
import Setting from '../Pages/Setting';
import Search from '../Pages/SearchPage';
function Routing() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <HomePage />
        },
        {
            path: "/dashboard",
            element: <Dashboard />
        },
        {
            path: "/pricing",
            element: <PricingPlan />
        },
        {
            path: "/contactus",
            element: <Contactus />
        },
        {
            path: "/login",
            element: <Login />
        },
        {
            path: "/signup",
            element: <Signup />
        },
        {
            path: "/collection/:name",
            element: <Sidebar />
        },
        {
            path: "/member",
            element: <Member />
        },
        {
            path: "/memberdetail/:id",
            element: <MemberDetail />
        },
        {
            path: "/upload",
            element: <Upload />
        },
        {
            path: "/profile",
            element: <Profile />
        },
        {
            path: "/termsandcondition",
            element: <TermsAndConditions />
        },
        {
            path: "/videocollection/:name",
            element: <VideoPage />
        },
        {
            path: "/blogs",
            element: <Blogs />
        },
        {
            path: "/blogs1",
            element: <BlogsPage1 />
        },
        {
            path: "/blogs2",
            element: <BlogsPage2 />
        },
        {
            path: "/blogs3",
            element: <BlogsPage3 />
        },
        {
            path: "/blogs4",
            element: <BlogsPage4 />
        },
        {
            path: "/setting",
            element: <Setting />
        },
        {
            path: "/search/:category/:name",
            element: <Search />
        },
        {
            path: "/detial/:name/:id/:userId",
            element: <DetailImagePage />
        }
    ]);

    return <RouterProvider router={router} />;
}

export default Routing;
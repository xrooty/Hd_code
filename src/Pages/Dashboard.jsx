import React from 'react'
import DashboardNavbar from '../Components/DashboardNavbar/DashboardNavbar'
import DashboardBanner1 from '../Components/DashboardBanner1/DashboardBanner1'
import DashboardBanner2 from '../Components/DashboardBanner2/DashboardBanner2'
import DashboardBanner3 from '../Components/DashboardBanner3/DashboardBanner3'
import Cookies from 'js-cookie';
import { useGlobalState } from '../Context/Context'
import { Spin } from 'antd'

function Dashboard() {
  const { userData } = useGlobalState()
  const id = Cookies.get('id');
  const token = Cookies.get('token');

  if (id && token && !userData) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <Spin />
      </div>
    )
  }

  return (
    <>
      <DashboardNavbar />
      <DashboardBanner1 />
      <DashboardBanner2 />
      <DashboardBanner3 />
    </>
  )
}

export default Dashboard

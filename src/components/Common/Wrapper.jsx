import React, {useContext} from 'react'
import Header from './Header'
import Navbar from './Navbar'
import { Outlet } from 'react-router'
import FloatingNotifications from './FloatingNotifications'
import { NotificationContext } from '../../context/NotificationContext'

function Wrapper() {
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  return (
    <>
      <Header/>
      <Navbar/>
      {isNotificationVisible && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
      <Outlet/>  
    </>
  )
}

export default Wrapper
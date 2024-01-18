import React, {useContext} from 'react'
import Header from '../../components/Common/Header'
import Navbar from '../../components/Common/Navbar'
import FloatingNotifications from '../../components/Common/FloatingNotifications'
import { NotificationContext } from '../../context/NotificationContext'

function Reconciliations() {
    const { notifData, isNotificationVisible } = useContext(NotificationContext);

  return (
    <>
        <Header/>
        <Navbar/>
        {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks}/>}
    </>
  )
}

export default Reconciliations
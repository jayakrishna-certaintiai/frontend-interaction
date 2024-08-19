import React, { useState } from 'react'
import MainPanelHeader from '../Common/MainPanelHeader'



const Mapper = ({companyId}) => {
    const [selectedTab, setSelectedTab] = useState("Projects");
    const arr = [
        {name: "Projects", isAuth: useHasAccessToFeature("F010", "P000000003")},
    ]

    const handleSelectedTab = (tab) => {
        setSelectedTab(tab);
    }
    
  return (
    <>
        <MainPanelHeader arr={arr} first={arr[0]?.name} onSelectedChange={handleSelectedTab} />
        {selectedTab === "Projects" && (
            <>
            
            </>
        )}
    </>
  )
}

export default Mapper
import React, { useState, useContext, useEffect } from "react";
import { Toolbar, Button } from "@mui/material";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { AuthContext } from "../../context/AuthProvider";
import moment from "moment";
import { Link } from "react-router-dom";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Box, Divider, List, Typography } from "@mui/material";


const iconStyle = { ml: 1, fontSize: "18px", color: "#9F9F9F" };
function SidePanelHeader() {
  
  const { authState } = useContext(AuthContext);
  const [selectedButton, setSelectedButton] = useState("Alerts");
  const [alerts, setAlerts] = useState([]);
  const [activity, setActivity] = useState([]);
  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: selectedButton === buttonName ? "white" : "#404040",
    fontSize: "11px",
    backgroundColor: selectedButton === buttonName ? "#03A69B" : "transparent",
    px: "4px",
    fontWeight: 600,
    borderRadius: "20px",
    "&:hover": {
      backgroundColor:
        selectedButton === buttonName ? "#03A69B" : "transparent",
    },
  });

  useEffect(()=>{
    getAndSetActivity();
    getAndSetAlerts();
  },[selectedButton])

  
  const getAndSetAlerts = async () =>{
    try {
      const res = await axios.get(
        `${BaseURL}/api/v1/alerts/${authState?.userInfo?.userId}/102/get-alerts`
      );
    //   const res = [
    //     {
    //         "alertId": "1",
    //         "companyId": "102",
    //         "relatedTo": "company",
    //         "alertTitle": "Alert Test",
    //         "relationId": "102",
    //         "alertDesc": "this is a test alert. Lets call it alert 2",
    //         "status": "active",
    //         "statusTime": null,
    //         "priority": "one",
    //         "createdBy": null,
    //         "createdTime": "2024-02-11T09:39:07.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": null
    //     },
    //     {
    //         "alertId": "2",
    //         "companyId": "102",
    //         "relatedTo": "company",
    //         "alertTitle": "Alert Test",
    //         "relationId": "102",
    //         "alertDesc": "this is a test alert. Lets call it alert 1",
    //         "status": "active",
    //         "statusTime": null,
    //         "priority": "one",
    //         "createdBy": null,
    //         "createdTime": "2024-02-11T09:39:23.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": null
    //     },
    //     {
    //         "alertId": "3",
    //         "companyId": "102",
    //         "relatedTo": "company",
    //         "alertTitle": "Alert Test",
    //         "relationId": "102",
    //         "alertDesc": "this is a test alert. Lets call it alert 12",
    //         "status": "active",
    //         "statusTime": null,
    //         "priority": "one",
    //         "createdBy": null,
    //         "createdTime": "2024-02-11T09:39:41.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": null
    //     },
    //     {
    //         "alertId": "4",
    //         "companyId": "102",
    //         "relatedTo": "company",
    //         "alertTitle": "Alert Test",
    //         "relationId": "102",
    //         "alertDesc": "this is a test alert. Lets call it alert 123",
    //         "status": "active",
    //         "statusTime": null,
    //         "priority": "one",
    //         "createdBy": null,
    //         "createdTime": "2024-02-11T09:39:59.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": null
    //     },{
    //       "alertId": "18",
    //       "companyId": "102",
    //       "relatedTo": "company",
    //       "alertTitle": "Alert Test",
    //       "relationId": "102",
    //       "alertDesc": "this is a test alert. Lets call it alert 2",
    //       "status": "active",
    //       "statusTime": null,
    //       "priority": "one",
    //       "createdBy": null,
    //       "createdTime": "2024-02-11T09:39:07.000Z",
    //       "modifiedBy": null,
    //       "modifiedTime": null,
    //       "sysModTime": null
    //   },
    //   {
    //       "alertId": "21",
    //       "companyId": "102",
    //       "relatedTo": "company",
    //       "alertTitle": "Alert Test",
    //       "relationId": "102",
    //       "alertDesc": "this is a test alert. Lets call it alert 1",
    //       "status": "active",
    //       "statusTime": null,
    //       "priority": "one",
    //       "createdBy": null,
    //       "createdTime": "2024-02-11T09:39:23.000Z",
    //       "modifiedBy": null,
    //       "modifiedTime": null,
    //       "sysModTime": null
    //   },
    //   {
    //       "alertId": "32",
    //       "companyId": "102",
    //       "relatedTo": "company",
    //       "alertTitle": "Alert Test",
    //       "relationId": "102",
    //       "alertDesc": "this is a test alert. Lets call it alert 12",
    //       "status": "active",
    //       "statusTime": null,
    //       "priority": "one",
    //       "createdBy": null,
    //       "createdTime": "2024-02-11T09:39:41.000Z",
    //       "modifiedBy": null,
    //       "modifiedTime": null,
    //       "sysModTime": null
    //   },
    //   {
    //       "alertId": "41",
    //       "companyId": "102",
    //       "relatedTo": "company",
    //       "alertTitle": "Alert Test",
    //       "relationId": "102",
    //       "alertDesc": "this is a test alert. Lets call it alert 123",
    //       "status": "active",
    //       "statusTime": null,
    //       "priority": "one",
    //       "createdBy": null,
    //       "createdTime": "2024-02-11T09:39:59.000Z",
    //       "modifiedBy": null,
    //       "modifiedTime": null,
    //       "sysModTime": null
    //   },{
    //     "alertId": "1",
    //     "companyId": "102",
    //     "relatedTo": "company",
    //     "alertTitle": "Alert Test",
    //     "relationId": "102",
    //     "alertDesc": "this is a test alert. Lets call it alert 2",
    //     "status": "active",
    //     "statusTime": null,
    //     "priority": "one",
    //     "createdBy": null,
    //     "createdTime": "2024-02-11T09:39:07.000Z",
    //     "modifiedBy": null,
    //     "modifiedTime": null,
    //     "sysModTime": null
    // },
    // {
    //     "alertId": "21",
    //     "companyId": "102",
    //     "relatedTo": "company",
    //     "alertTitle": "Alert Test",
    //     "relationId": "102",
    //     "alertDesc": "this is a test alert. Lets call it alert 1",
    //     "status": "active",
    //     "statusTime": null,
    //     "priority": "one",
    //     "createdBy": null,
    //     "createdTime": "2024-02-11T09:39:23.000Z",
    //     "modifiedBy": null,
    //     "modifiedTime": null,
    //     "sysModTime": null
    // },
    // {
    //     "alertId": "31",
    //     "companyId": "102",
    //     "relatedTo": "company",
    //     "alertTitle": "Alert Test",
    //     "relationId": "102",
    //     "alertDesc": "this is a test alert. Lets call it alert 12",
    //     "status": "active",
    //     "statusTime": null,
    //     "priority": "one",
    //     "createdBy": null,
    //     "createdTime": "2024-02-11T09:39:41.000Z",
    //     "modifiedBy": null,
    //     "modifiedTime": null,
    //     "sysModTime": null
    // },
    // {
    //     "alertId": "41",
    //     "companyId": "102",
    //     "relatedTo": "company",
    //     "alertTitle": "Alert Test",
    //     "relationId": "102",
    //     "alertDesc": "this is a test alert. Lets call it alert 123",
    //     "status": "active",
    //     "statusTime": null,
    //     "priority": "one",
    //     "createdBy": null,
    //     "createdTime": "2024-02-11T09:39:59.000Z",
    //     "modifiedBy": null,
    //     "modifiedTime": null,
    //     "sysModTime": null
    // }
    //   ]
      setAlerts(res);
    } catch (error) {
      console.error(error);
    }
  };

  const getAndSetActivity = async () =>{
    try {
      const res = await axios.get(
        `${BaseURL}/api/v1/alerts/${authState?.userInfo?.userId}/102/get-alerts`
      );
    //   const res = [
    //     {
    //         "interactionID": "dbcd96a2613444cc8f45ac60cad2a4e0",
    //         "conversationId": null,
    //         "companyId": "1001",
    //         "interactionTo": null,
    //         "interactionFrom": null,
    //         "EmailSenderName": null,
    //         "ccRecipients": null,
    //         "interactionTime": "2024-02-10T18:06:20.000Z",
    //         "interactionCategory": null,
    //         "interactionActivityType": "unknown",
    //         "interactionSubject": null,
    //         "interactionDesc": null,
    //         "relatedTo": "project",
    //         "relationId": "000000000037075",
    //         "status": null,
    //         "statusTime": null,
    //         "createdBy": null,
    //         "createdTime": "2024-02-10T18:06:20.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": "2024-02-10T18:06:20.000Z",
    //         "EmailSent": null,
    //         "updatetimeStamp": null,
    //         "firstInteraction": null
    //     },
    //     {
    //         "interactionID": "44a80b94d1214134ab745f8be2fe2b02",
    //         "conversationId": null,
    //         "companyId": "1001",
    //         "interactionTo": null,
    //         "interactionFrom": null,
    //         "EmailSenderName": null,
    //         "ccRecipients": null,
    //         "interactionTime": "2024-02-10T18:06:24.000Z",
    //         "interactionCategory": null,
    //         "interactionActivityType": "unknown",
    //         "interactionSubject": null,
    //         "interactionDesc": null,
    //         "relatedTo": "project",
    //         "relationId": "000000000037075",
    //         "status": null,
    //         "statusTime": null,
    //         "createdBy": null,
    //         "createdTime": "2024-02-10T18:06:24.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": "2024-02-10T18:06:24.000Z",
    //         "EmailSent": null,
    //         "updatetimeStamp": null,
    //         "firstInteraction": null
    //     },
    //     {
    //         "interactionID": "b09cc7006246418a8200be25e6cf2303",
    //         "conversationId": null,
    //         "companyId": "1001",
    //         "interactionTo": null,
    //         "interactionFrom": null,
    //         "EmailSenderName": null,
    //         "ccRecipients": null,
    //         "interactionTime": "2024-02-10T18:06:26.000Z",
    //         "interactionCategory": null,
    //         "interactionActivityType": "unknown",
    //         "interactionSubject": null,
    //         "interactionDesc": null,
    //         "relatedTo": "project",
    //         "relationId": "000000000037075",
    //         "status": null,
    //         "statusTime": null,
    //         "createdBy": null,
    //         "createdTime": "2024-02-10T18:06:26.000Z",
    //         "modifiedBy": null,
    //         "modifiedTime": null,
    //         "sysModTime": "2024-02-10T18:06:26.000Z",
    //         "EmailSent": null,
    //         "updatetimeStamp": null,
    //         "firstInteraction": null
    //     }
    // ]
      setActivity(res);
    } catch (error) {
      console.error(error);
    }
  };
  const renderAlerts = () =>{
    return alerts.map(alert =>{
      return (
        <div 
          key={alert.alertId}
          style={{
            width:'100%',
            borderTop: '1px solid #E4E4E4',
            height: '80px',
            paddingTop: '12px',
            paddingLeft: '12px',
            paddingRight: '12px',
            font: 'Montserrat, sans-serif',
          }}
        >
          <div
            style={{
              display:'flex',
              justifyContent:'space-between',
              width:'100%',
            }}
          >
            <div>{moment(alert?.createdTime)?.format("DD/MM/YYYY HH:mm:ss")}</div>
            <div>
              <Link to={"/alerts"}>
                <OpenInNewIcon sx={iconStyle} />
              </Link>
            </div>
          </div>
          <div 
            style={{
              fontSize:'14px'
            }}
          >
            {alert.alertDesc}
          </div>
        </div>
      )
    })
  }

  const renderActivity = () =>{
    return activity.map(a =>{
      return(
        <div>
          {a.interactionID}
        </div>
      )
    })
  }

  const renderNotes = () =>{
    return (
      <div style={{ color: "orange", fontSize: "34px", fontWeight: 600 }}>
        Notes
      </div>
    )
  }

  const renderHistory = () =>{
    return (
      <div style={{ color: "orange", fontSize: "34px", fontWeight: 600 }}>
        History is <br/>coming soon
      </div>
    )
  }

  return (
    <>
      <Toolbar variant="dense">
        {["Alerts", "Activity", "Notes", "History"].map((buttonName) => (
          <Button
            key={buttonName}
            sx={buttonStyle(buttonName)}
            onClick={() => setSelectedButton(buttonName)}
          >
            {buttonName}
          </Button>
        ))}
      </Toolbar>
      <div
        style={{
          height: "50vh",
          backgroundColor: "white",
          overflowY: 'scroll',    
          overflow: 'auto'
        }}
      >
      {
        (selectedButton === 'Alerts') && renderAlerts()
      }
      {
        (selectedButton === 'Activity') && renderActivity()
      }
      {
        (selectedButton === 'Notes') && renderNotes()
      }
      {
        (selectedButton === 'History') && renderHistory()
      }
      </div>
    </>
  );
}

export default SidePanelHeader;

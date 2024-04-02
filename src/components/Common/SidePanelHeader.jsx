import MailIcon from "@mui/icons-material/Mail";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Button, Toolbar, Typography } from "@mui/material";
import axios from "axios";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BaseURL } from "../../constants/Baseurl";
import { useAuthContext } from "../../context/AuthProvider";
import { NotificationContext } from "../../context/NotificationContext";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import NavigationWithId from "./NavigationWithId";


const iconStyle = { ml: 1, fontSize: "18px", color: "#9F9F9F" };
function SidePanelHeader({ type, id }) {
  const navigate = useNavigate();
  const { authState } = useAuthContext();
  const { alerts } = useContext(NotificationContext);
  let rolesInfo =
    Array.isArray(authState?.rolesInfo) && (authState?.rolesInfo).length > 0
      ? authState?.rolesInfo[0]
      : {};
  const [selectedButton, setSelectedButton] = useState("Alerts");
  const [history, setHistory] = useState([]);
  const [activity, setActivity] = useState([]);
  const [notes, setNotes] = useState([]);

  const buttonStyle = (buttonName) => ({
    textTransform: "capitalize",
    color: "#404040",
    fontSize: "11px",
    backgroundColor:
      selectedButton === buttonName ? "#03A69B1A" : "transparent",
    borderBottom: selectedButton === buttonName ? "3px solid #00A398" : "none",
    px: 1.5,
    mr: "2px",
    minHeight: "48px",
    fontWeight: 600,
    borderRadius: "0px",
    "&:hover": {
      backgroundColor: "#03A69B1A",
      borderBottom: "3px solid #00A398",
    },
  });

  const mailIconStyle = { mr: 1, fontSize: "16px", color: "black" };
  const dateTextStyle = {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
  };

  const linkStyle = {
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
  };

  const renderAlerts = () => {
    return alerts.map((alert) => {
      return (
        <div
          key={alert.alertId}
          style={{
            width: "100%",
            borderTop: "1px solid #E4E4E4",
            height: "80px",
            paddingTop: "12px",
            paddingLeft: "12px",
            paddingRight: "12px",
            font: "Montserrat, sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div>
              {moment(alert?.createdTime)?.format("DD/MM/YYYY HH:mm:ss")}
            </div>
            <div>
              <Link to={"/alerts"}>
                <OpenInNewIcon sx={iconStyle} />
              </Link>
            </div>
          </div>
          <div
            style={{
              fontSize: "14px",
            }}
          >
            {alert.alertDesc}
          </div>
        </div>
      );
    });
  };

  useEffect(() => {
    const getHistory = async () => {
      try {
        const res = await axios.get(
          `${BaseURL}/api/v1/platform-activity/${localStorage.getItem(
            "userid"
          )}/get-history`,
          {
            params: {
              relatedTo: type,
              relationId: id,
              // companyIds: JSON.stringify([id]),
            },
          }
        );
        setHistory(res.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    const getAndSetActivity = async () => {
      try {
        const res = await axios.get(
          `${BaseURL}/api/v1/interactions/${localStorage.getItem(
            "userid"
          )}/hjgjhg/get-activity-with-filters`,
          {
            params: {
              relatedTo: type,
              relationId: id,
            },
          }
        );
        setActivity(res.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    const getAndSetNotes = async () => {
      try {
        const res = await axios.get(
          `${BaseURL}/api/v1/notes/${localStorage.getItem("userid")}/get-notes`
        );
        setNotes(res.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    const setRequiredData = async () => {
      if (selectedButton === "History") {
        getHistory();
      }
      if (selectedButton === "Activity") {
        getAndSetActivity();
      }
      // if (selectedButton === "Notes") {
      //   getAndSetNotes();
      // }
    };
    setRequiredData();
  }, [
    selectedButton,
    rolesInfo.companyId,
    localStorage.getItem("userid"),
    type,
    id,
  ]);

  const renderActivity = () => {
    return activity.map((a) => {
      return (
        <div
          key={a.interactionID}
          style={{
            width: "100%",
            borderTop: "1px solid #E4E4E4",
            height: "140px",
            paddingTop: "12px",
            paddingLeft: "12px",
            paddingRight: "12px",
            font: "Montserrat, sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div>
              <Typography sx={dateTextStyle}>
                <MailIcon sx={mailIconStyle} />
                Interactions
              </Typography>
            </div>
            <div style={{ alignItems: "center", display: "flex" }}>
              <span>
                {a.modifiedTime
                  ? moment(a?.modifiedTime)?.format("DD/MM/YYYY HH:mm:ss")
                  : moment(a?.createdTime)?.format("DD/MM/YYYY HH:mm:ss")}
              </span>
              <Link to={"/activity"}>
                <OpenInNewIcon sx={iconStyle} />
              </Link>
            </div>
          </div>
          <div
            style={{
              fontSize: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "start",
              }}
            >
              <div
                style={{
                  paddingRight: "30px",
                }}
              >
                <div>Activity Name</div>
                <div>To</div>
                <div>From</div>
                <div>Subject</div>
              </div>
              <div>
                <div>
                  <span>: </span>
                  <span
                    style={{
                      color: "#00A398",
                      textDecoration: "underline",
                    }}
                  >
                    {a.interactionSubject}
                  </span>
                </div>
                <div>
                  <span>: </span>
                  <span
                    style={{
                      color: "#00A398",
                      textDecoration: "underline",
                    }}
                  >
                    {
                      a && a?.interactionTo
                      // &&
                      // JSON.parse(a?.interactionTo?.replaceAll("'", '"')).join(
                      //   ", "
                      // )
                    }
                  </span>
                </div>
                <div>
                  <span>: </span>
                  <span
                    style={{
                      color: "#00A398",
                      textDecoration: "underline",
                    }}
                  >
                    {a.interactionFrom}
                  </span>
                </div>
                <div>
                  <span>: </span>
                  <span
                    style={{
                      color: "#00A398",
                      textDecoration: "underline",
                    }}
                  >
                    {`${"Information pending"}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              color: "#9F9F9F",
              whiteSpace: "nowrap",
              overflow: "hidden",
              paddingTop: "20px",
            }}
          >
            {a.interactionDesc}
          </div>
        </div>
      );
    });
  };

  const renderNotes = () => {
    return notes.map((note) => (
      <>
        <div
          style={{
            width: "100%",
            borderTop: "1px solid #E4E4E4",
            height: "100px",
            paddingTop: "12px",
            paddingLeft: "12px",
            paddingRight: "12px",
            font: "Montserrat, sans-serif",
          }}
        >
          <div style={{ color: "#9F9F9F" }}>
            <span>
              {note.modifiedTime
                ? moment(note?.modifiedTime)?.format("DD/MM/YYYY HH:mm:ss")
                : moment(note?.createdTime)?.format("DD/MM/YYYY HH:mm:ss")}
            </span>
          </div>
          <div
            style={{
              fontSize: "14px",
            }}
          >
            {note.notes}
          </div>
        </div>
      </>
    ));
  };

  const renderHistory = () => {
    return history.map((item) => {
      return (
        <div
          key={item?.id}
          style={{
            width: "100%",
            borderTop: "1px solid #E4E4E4",
            height: "80px",
            paddingTop: "12px",
            paddingLeft: "12px",
            paddingRight: "12px",
            font: "Montserrat, sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div>{moment(item?.timestamp)?.format("DD/MM/YYYY HH:mm:ss")}</div>
            <div>
              <NavigationWithId
                route={`/${item?.relatedTo}/info?${
                  type === "projects" ? "projectId" : "clientId"
                }=${encodeURIComponent(item.relationId)}`}
              >
                <OpenInNewIcon sx={iconStyle} />
              </NavigationWithId>
            </div>
          </div>
          <div
            style={{
              fontSize: "12px",
              fontWeight: "500",
            }}
          >
            {console.log(item?.message)}
            {console.log(JSON.parse(item?.message?.split("<>")[1]).entityName)}
            <span style={linkStyle}>
              {JSON.parse(item?.message?.split("<>")[1]).entityName}
            </span>
            <span>{item?.message?.split("<>")[2]}</span>
            <span style={linkStyle}>
              {JSON.parse(item?.message?.split("<>")[3]).entityName}
            </span>
            <span>{item?.message?.split("<>")[4]}</span>
          </div>
        </div>
      );
    });
  };
  const arr = [
    { name: "Alerts", isAuth: useHasAccessToFeature("F041", "P000000003") },
    { name: "Activity", isAuth: useHasAccessToFeature("F023", "P000000003") },
    { name: "Notes", isAuth: true },
    { name: "History", isAuth: true },
  ];

  return (
    <>
      <Toolbar variant="dense">
        {arr.map(({ name, isAuth }) => {
          if (isAuth) {
            return (
              <Button
                key={name}
                sx={buttonStyle(name)}
                onClick={() => setSelectedButton(name)}
              >
                {name}
              </Button>
            );
          }
          return null;
        })}
      </Toolbar>
      <div
        style={{
          height: "100%",
          backgroundColor: "white",
          overflowY: "scroll",
          overflow: "auto",
          borderRadius: "20px",
          paddingBottom: "10px",
        }}
      >
        {useHasAccessToFeature("F041", "P000000003") &&
          selectedButton === "Alerts" &&
          renderAlerts()}
        {useHasAccessToFeature("F023", "P000000003") &&
          selectedButton === "Activity" &&
          renderActivity()}
        {selectedButton === "Notes" && renderNotes()}
        {selectedButton === "History" && renderHistory()}
      </div>
    </>
  );
}

export default SidePanelHeader;

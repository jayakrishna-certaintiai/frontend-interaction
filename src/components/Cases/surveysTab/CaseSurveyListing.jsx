import React, { useState } from "react";
import { TableBody, TableRow, TableCell, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import ProjectTableCell from "../../Common/ProjectTableCell";
import ContactTableCell from "../../Common/ContactTableCell";
import axios from "axios";
import { BaseURL } from "../../../constants/Baseurl";

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 0.5,
    fontSize: "12px",
};

const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
};

const tableData = {
    columns: [
        "Project ID",
        "Timesheet",
        "Month",
        "Total R&D Hours",
        "Hourly Rate",
        "R&D Expense",
        "",
    ],
    rows: [
        {
            id: 1,
            projectId: "",
            timesheet: "",
            month: "",
            rndHours: "",
            hourlyRate: "",
            rndExpense: "",
        },
    ],
};



const CaseSurveyListing = ({ getReminderStatusId, fetchSurveyList, handleShowSurveyDetails, handleSelectedSurveyId, filledRows = [] }) => {

    // console.log("filledRows", filledRows);
    const [ anchorEl, setAnchorEl ] = useState(null);
    const [ selectedIndex, setSelectedIndex ] = useState(null);
    const [ allStatus, setAllStatus ] = React.useState([]);
    const [ reminderStatusId, setReminderStatusId ] = React.useState("");
    const [ revokeStatusId, setRevokeStatusId ] = React.useState("");
    const [ grantStatusId, setGrantStatusId ] = React.useState("");



    // axios.get(
    //     `${BaseURL}/api/v1/timesheets/${localStorage.getItem(
    //         "userid"
    //     )}/1/timesheet-logs`
    // );

    const getSurveyStatusIds = async () => {
        const res = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem(
            "userid"
        )}/surveytypes`)

        // console.log("get survey status :", res.data.data);
        setAllStatus(res.data.data)
    }


    React.useEffect(() => {
        getSurveyStatusIds();
    }, [])

    React.useEffect(() => {
        allStatus.map((st) => {
            if (st.surveyStatus === "Send Reminder") {
                setReminderStatusId(st.surveyStatusId);
            } else if (st.surveyStatus === "Revoke") {
                setRevokeStatusId(st.surveyStatusId)
            } else {
                setGrantStatusId(st.surveyStatusId);
            }
        })
    }, [ allStatus ])

    React.useEffect(() => {
        getReminderStatusId(reminderStatusId);
    }, [ reminderStatusId ])

    const handleClick = (event, index) => {
        setAnchorEl(event.currentTarget);
        setSelectedIndex(index);
    };



    const handleClose = () => {
        setAnchorEl(null);
        setSelectedIndex(null);
    };

    // const res = await axios.post(
    //     `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/mail`,
    //     {
    //         toMail: recieversEmail,
    //         subject: subject,
    //         message: description,
    //         ccMails: cc,
    //     }
    // );


    const handleSendReminder = async (surveyId) => {
        try {
            const res = await axios.post(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${surveyId}/updatesurvey`,
                {
                    surveyStatusId: reminderStatusId,
                }
            );
            fetchSurveyList();
        } catch (err) {
            console.log(err);
        }
    }

    const handleRevokeAccess = async (surveyId) => {
        try {
            const res = await axios.post(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${surveyId}/updatesurvey`,
                {
                    surveyStatusId: revokeStatusId,
                }
            );
            fetchSurveyList();
        } catch (err) {
            console.log(err);
        }
    }

    const handleGrantAccess = async (surveyId) => {
        try {
            const res = await axios.post(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${surveyId}/updatesurvey`,
                {
                    surveyStatusId: grantStatusId,
                }
            );
            fetchSurveyList();
        } catch (err) {
            console.log(err);
        }
    }

    // const handleSurveysClick = () => { 

    // };

    return (
        <>
            <TableBody>
                {filledRows?.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>

                        <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }} onClick={() => {
                            console.log("Clicked handleShowSurveyDetails");
                            handleShowSurveyDetails();
                            console.log("returning from handleShowSurveyDetails");
                            handleSelectedSurveyId(row.surveyId);
                        }}>
                            {row?.surveyCode}
                        </TableCell>
                        <TableCell sx={cellStyle}>{row?.projectId || ""}</TableCell>
                        <ProjectTableCell
                            id={row?.projectId}
                            name={`${row?.projectName}`}
                        />
                         <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sendDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.responseDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.age || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sentBy || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sendTo || ""}</TableCell>
                        <TableCell sx={cellLinkStyle}>
                            <a href={row?.privateUrl}>go to Link</a>
                        </TableCell>
                          {/* <TableCell sx={cellStyle}>{row?.internalUrl|| ""}</TableCell> */}
                        {/* <TableCell sx={cellStyle}>
                            <MoreVertIcon
                                sx={{ color: '#9F9F9F', cursor: 'pointer', transform: selectedIndex !== rowIndex ? 'none' : 'rotate(90deg)' }}
                                onClick={(event) => handleClick(event, rowIndex)}
                            />
                            {row.status === "Sent" || row.status === "Granted" || row.status === "Reminder Sent" ? (
                                <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl) && selectedIndex === rowIndex}
                                    onClose={handleClose}
                                >
                                    <MenuItem onClick={() => handleSendReminder(row.surveyId)}>Send Reminder</MenuItem>
                                    <MenuItem onClick={() => handleRevokeAccess(row.surveyId)}>Revoke Access</MenuItem>
                                </Menu>
                            ) : row.status === "Revoked" ? (
                                <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl) && selectedIndex === rowIndex}
                                    onClose={handleClose}
                                >
                                    <MenuItem onClick={() => { handleGrantAccess(row.surveyId) }}>Grant Access</MenuItem>
                                </Menu>
                            ) : null}
                        </TableCell> */}

                    </TableRow>
                ))}
            </TableBody>
        </>
    );
};

export default CaseSurveyListing;

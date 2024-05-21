import { useState } from "react";
import { TableBody, TableRow, TableCell, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import ProjectTableCell from "../../Common/ProjectTableCell";
import ContactTableCell from "../../Common/ContactTableCell";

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

const CaseSurveyListing = ({ handleShowSurveyDetails, handleSelectedSurveyId, filledRows = [] }) => {

    // console.log("filledRows", filledRows);
    const [ anchorEl, setAnchorEl ] = useState(null);
    const [ selectedIndex, setSelectedIndex ] = useState(null);

    const handleClick = (event, index) => {
        setAnchorEl(event.currentTarget);
        setSelectedIndex(index);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setSelectedIndex(null);
    };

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
                        <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
                        <ProjectTableCell
                            id={row?.projectId}
                            name={`${row?.projectName}`}
                        />
                        <ContactTableCell id={row?.respondedId} name={row?.respondedBy} />
                        <TableCell sx={cellStyle}>{row?.sentBy || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sendDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.responseDate || ""}</TableCell>
                        {/* <TableCell sx={cellStyle}>{row?.version || ""}</TableCell> */}
                        <TableCell sx={cellStyle}>
                            <MoreVertIcon
                                sx={{ color: '#9F9F9F', cursor: 'pointer', transform: selectedIndex !== rowIndex ? 'none' : 'rotate(90deg)' }}
                                onClick={(event) => handleClick(event, rowIndex)}
                            />
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl) && selectedIndex === rowIndex}
                                onClose={handleClose}
                            >
                                <MenuItem onClick={handleClose}>Send Reminder</MenuItem>
                                <MenuItem onClick={handleClose}>Revoke Access</MenuItem>
                            </Menu>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    );
};

export default CaseSurveyListing;

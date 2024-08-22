import { useState } from "react";
import { TableBody, TableRow, TableCell, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ProjectTableCell from "../Common/ProjectTableCell";
import FormatDatetime from "../../../src/utils/helper/FormatDatetime";

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 1.5,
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

const ContactsSalaryTableBody = ({ filledRows = [] }) => {

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);

    const handleClick = (event, index) => {
        setAnchorEl(event.currentTarget);
        setSelectedIndex(index);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setSelectedIndex(null);
    };

    return (
        <>
            <TableBody>
                {filledRows?.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        <TableCell sx={{ ...cellStyle, color: "#00A398" }}>{row?.annualRate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.hourlyRate || ""}</TableCell>
                        <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>{FormatDatetime(row?.startDate) || ""}</TableCell>
                        <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>{FormatDatetime(row?.endDate) || ""}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    );
};

export default ContactsSalaryTableBody;

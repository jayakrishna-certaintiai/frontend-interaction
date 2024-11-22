import { TableBody, TableCell, TableRow } from "@mui/material";
import ContactTableCell from "../Common/ContactTableCell";
import CompanyTableCell from "../Common/CompanyTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";
import { formatCurrency } from "../../utils/helper/FormatCurrency";

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    fontSize: "13px",
    py: 1,
};

const currencyCellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "right",
    fontSize: "13px",
    py: 1,
    color: "#FD5707",
};

const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
};

const formatToTwoDecimalPlaces = (value) =>
    value !== undefined && value !== null ? parseFloat(value).toFixed(2) : "";

const ProjectsTeamTableBody = ({ data }) => {
    return (
        <TableBody>
            {data.map((row, index) => (
                <TableRow id={index} key={index}>
                    <ContactTableCell id={row?.contactId} name={row?.employeeId} />
                    <ContactTableCell
                        id={row?.contactId}
                        name={`${row?.firstName || ""} ${row?.lastName || ""}`}
                    />
                    <TableCell
                        sx={{ ...cellStyle, textAlign: "left" }}
                        id={row?.teamMemberId}
                    >
                        {row?.employementType || ""}
                    </TableCell>
                    <TableCell
                        sx={{ ...cellStyle, textAlign: "left" }}
                        id={row?.teamMemberId}
                    >
                        {row?.employeeTitle}
                    </TableCell>
                    <CompanyTableCell
                        id={row?.companyId}
                        name={row?.companyName}
                    />
                    <ProjectTableCell
                        id={row?.projectId}
                        name={row?.projectCode}
                    />
                    <ProjectTableCell
                        id={row?.projectId}
                        name={row?.projectName}
                    />
                    <TableCell
                        id={row?.teamMemberId}
                        sx={currencyCellStyle}
                    >
                        {formatToTwoDecimalPlaces(row?.totalHours)}
                    </TableCell>
                    <TableCell
                        id={row?.teamMemberId}
                        sx={currencyCellStyle}
                    >
                        {row?.hourlyRate
                            ? formatCurrency(
                                  formatToTwoDecimalPlaces(row?.hourlyRate),
                                  "en-US",
                                  row?.currency || "USD"
                              )
                            : ""}
                    </TableCell>
                    <TableCell
                        id={row?.teamMemberId}
                        sx={currencyCellStyle}
                    >
                        {row?.totalCost
                            ? formatCurrency(
                                  formatToTwoDecimalPlaces(row?.totalCost),
                                  "en-US",
                                  row?.currency || "USD"
                              )
                            : ""}
                    </TableCell>
                    <TableCell
                        id={row?.teamMemberId}
                        sx={currencyCellStyle}
                    >
                        {formatToTwoDecimalPlaces(row?.rndPotential)}
                    </TableCell>
                    <TableCell
                        id={row?.teamMemberId}
                        sx={currencyCellStyle}
                    >
                        {row?.rndCredits
                            ? formatCurrency(
                                  formatToTwoDecimalPlaces(row?.rndCredits),
                                  "en-US",
                                  row?.currency || "USD"
                              )
                            : ""}
                    </TableCell>
                    <TableCell
                        id={row?.teamMemberId}
                        sx={currencyCellStyle}
                    >
                        {row?.qreCost
                            ? formatCurrency(
                                  formatToTwoDecimalPlaces(row?.qreCost),
                                  "en-US",
                                  row?.currency || "USD"
                              )
                            : ""}
                    </TableCell>
                </TableRow>
            ))}
        </TableBody>
    );
};

export default ProjectsTeamTableBody;

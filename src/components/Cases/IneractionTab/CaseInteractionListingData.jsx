
import { TableBody, TableCell, TableRow } from '@mui/material'
import React from 'react';
import ProjectTableCell from '../../Common/ProjectTableCell';
import { Link } from "react-router-dom";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import NavigationWithId from '../../Common/NavigationWithId';

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 1,
    fontSize: "12px",
};

const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
    textAlign: "left"
};

const iconStyle = { fontSize: "20px", color: "#9F9F9F" };

const CaseInteractionListingData = ({ rowData, handleShowInteractionListing, handleInteractionId, usedfor }) => {
    return (
        <>
            <TableBody>

                {rowData?.map((row) => (
                    <TableRow key={row?.interactionsIdentifier}>
                        <TableCell sx={cellLinkStyle} onClick={() => {
                            handleShowInteractionListing();
                            handleInteractionId(row?.interactionId || "", row?.interactionsIdentifier);
                        }}>{row?.interactionsIdentifier || ""}</TableCell>

                        {/* <ProjectTableCell id={row.projectIdentifier} name={<OpenInNewIcon/>} tabName={"Interactions"} /> */}
                         {usedfor == 'case' && <TableCell sx={cellStyle}>
                        <NavigationWithId route={`/projects/info?projectId=${row.projectIdentifier}&tabName=Interactions`}><OpenInNewIcon style={iconStyle}/></NavigationWithId>
                        </TableCell>}
                        <ProjectTableCell id={row.projectIdentifier} name={row?.projectId} tabName={""} />
                        <ProjectTableCell id={row.projectIdentifier} name={row?.projectName || ""} />
                        <TableCell sx={cellStyle}>
                            <Link>
                                {row?.status
                                    ? row?.status
                                        .toLowerCase()
                                        .replace(/(^\w|[^a-zA-Z0-9]+(\w))/g, (match, p1, chr) => ' ' + p1.toUpperCase())
                                        .trim()
                                    : ""}
                            </Link>
                        </TableCell>
                        <TableCell sx={cellStyle}>{row?.sentDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.responseDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sentTo || ""}</TableCell>
                        <TableCell sx={cellLinkStyle}>
                            {row?.externalLink && <a href={row?.externalLink} target='blank'>Link</a>}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    )
}

export default CaseInteractionListingData
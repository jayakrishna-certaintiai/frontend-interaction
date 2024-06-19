
import { TableBody, TableCell, TableRow } from '@mui/material'
import React from 'react';
import CaseProjectRedirect from './CaseProjectRedirect';
import ProjectTableCell from '../../Common/ProjectTableCell';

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

const CaseInteractionListingData = ({ rowData, handleShowInteractionListing, handleInteractionId }) => {
    return (
        <>
            <TableBody>
                {console.log("interaction data :", rowData)}
                {rowData?.map((row) => (
                    <TableRow key={row?.interactionsIdentifier}>
                        <TableCell sx={cellLinkStyle} onClick={() => {
                            handleShowInteractionListing();
                            handleInteractionId(row?.interactionId || "", row?.interactionsIdentifier);
                        }}>{row?.interactionsIdentifier || ""}</TableCell>
                        <ProjectTableCell id={row.projectIdentifier} name={row?.projectName} tabName={""}>{row?.projectId}</ProjectTableCell>
                        <TableCell sx={cellStyle}>{row?.projectName}</TableCell>
                        <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sentDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.responseDate || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.sentTo || ""}</TableCell>
                        <TableCell sx={cellLinkStyle}>
                            <a href={row?.externalLink} target='blank'>Link</a>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    )
}

export default CaseInteractionListingData
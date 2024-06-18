
import { TableBody, TableCell, TableRow } from '@mui/material'
import React from 'react';

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 1.8,
    fontSize: "12px",
};

const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
    textAlign: "center"
};

const CaseSummaryListing = ({ rowData, handleShowSummaryListing, getTechnicalSummaryId }) => {
    return (
        <>
            <TableBody>
                {rowData?.map((row, index) => (
                    <TableRow key={row?.TechnicalSummaryId}>
                        <TableCell sx={cellLinkStyle} onClick={() => {
                            handleShowSummaryListing();
                            getTechnicalSummaryId(row?.TechnicalSummaryId || "");
                        }}>{row?.TechnicalSummaryIdentifier || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.ProjectId || ""}</TableCell>
                        <TableCell sx={{ ...cellStyle, textAlign: "left" }}>{row?.ProjectName}</TableCell>
                        <TableCell sx={cellStyle}>{row?.GeneratedOn || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.GeneratedBy || ""}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    )
}

export default CaseSummaryListing
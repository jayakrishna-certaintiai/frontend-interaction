
import { TableBody, TableCell, TableRow } from '@mui/material'
import React from 'react';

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
    textAlign: "left"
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
                        }}>{row?.TechnicalSummaryId || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.ProjectId || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.ProjectName}</TableCell>
                        <TableCell sx={cellStyle}>{row?.TaxConsultantName || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.GeneratedOn || ""}</TableCell>
                        <TableCell sx={cellStyle}>{row?.LastEditedOn || ""}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    )
}

export default CaseSummaryListing
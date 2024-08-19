import { Paper, Table, TableContainer } from '@mui/material'
import React, { useState } from 'react'
import TableHeader from './TableHeader'
import EmployeeTableBody from './EmployeeTablebody';

const tableData = {
    columns: ["Sheet ID", "Sheet Name", "Related To", "Uploaded By", "Uploaded On", "Status", "Note"],
    rows: [
        {
            sheetID: "SH_0001",
            sheetName: "Employees Sheet",
            relatedTo: "Employees",
            UploadedBy: "Manisha",
            UploadedOn: "19/08/2024 1:06:04",
            Status: "Uploaded",
            Note: "Uploaded successfully"
        },
        {
            sheetID: "SH_0002",
            sheetName: "infotech_Sheet",
            relatedTo: "Wages",
            UploadedBy: "Manisha",
            UploadedOn: "12/08/2024 1:06:04",
            Status: "Uploaded",
            Note: "Uploaded successfully"
        },
    ],
};

const styles = {
    paper: {
        display: "flex",
        width: "98%",
        mx: "auto",
        mt: 2,
        flexDirection: "column",
        borderRadius: "20px",
        mb: 3,
        boxShadow: "0px 3px 6px #0000001F",
    }
}

const EmployeeListing = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);

    return (
        <>
            <Paper sx={styles.paper}>
                <TableContainer>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHeader tableData={tableData} />
                        <EmployeeTableBody data={tableData?.rows} currentPage={currentPage} itemsPerPage={itemsPerPage} />
                    </Table>
                </TableContainer>
            </Paper>
        </>
    )
}

export default EmployeeListing
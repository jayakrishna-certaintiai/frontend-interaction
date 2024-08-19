import { Paper, Table, TableContainer, useScrollTrigger } from '@mui/material'
import React, { useState } from 'react'
import TableHeader from './TableHeader'
import TimesheetTableBody from '../Timesheets/TimesheetTableBody';
import CommonTableBody from './CommonTableBody';
import CustomPagination from './CustomPagination';

const tableData = {
    columns: ["Sheet ID", "Sheet Name", "Uploaded By", "Uploaded On", "Status", "Note"],
    rows: [
        {
            sheetID: "SH_0001",
            sheetName: "Project Sheet",
            UploadedBy: "Satyanarayan Patra",
            UploadedOn: "13/08/2024 18:58:13",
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

const SheetsListing = ( {page, projectsSheets} ) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [totalPages, setTotalPages] = useState(1);

    const handleChangePage = (newPage) => {
        setCurrentPage(newPage);
      };

      const handleChangeItemsPerPage = (items) => {
        setItemsPerPage(items);
        setCurrentPage(1);
      };

    return (
        <>
            <Paper sx={styles.paper}>
                <TableContainer>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHeader tableData={tableData} />
                 
                        <CommonTableBody data={projectsSheets} currentPage={currentPage} itemsPerPage={itemsPerPage} page={page} />
                    </Table>
                </TableContainer>
                {/* <CustomPagination currentPage={currentPage} totalPages={totalPages} changePage={handleChangePage} changeItemsPerPage={handleChangeItemsPerPage} minRows={20} /> */}
            </Paper>
        </>
    )
}

export default SheetsListing
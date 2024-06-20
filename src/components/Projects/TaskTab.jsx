import React, { useEffect, useState } from "react";
import { Box, Button, Table, TableContainer, TablePagination } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import AddIcon from "@mui/icons-material/Add";
import MiniTableHeader from "../Common/MiniTableHeader";
import TeamTableBody from "./TeamTableBody";
import TeamModal from "./Team/TeamModal";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import TaskTableBody from "./TaskTableBody";

const tableData = {
    columns: [
        "Task Date",
        "Project ID",
        "Task Description",
        // "Employee",
        "R&D Classification",
        "Hourly Rate",
        "Task Effort(Hrs)",
        "Total Expense",
        "R&D Expense",
        "Created By",
        "Created Time",
        "Modified By",
        "Modified Time",
        "Task ID",
    ],
    rows: [
        {
            id: 1,
            name: "Adam Smith",
            title: "Finance Head",
            role: "Finance Head",
            company: "Apple Inc.",
            status: "Active",
            startDate: "01/01/2023",
            endDate: "-",
            phone: "(336)-222-7000",
            email: "adamsmith@apple.com",
        },
    ],
};

function Task({
    data,
    latestUpdateTime,
    modifiedBy,
    fetchTaskMembers,
    details,
}) {
    const [modalOpen, setModalOpen] = useState(false);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [filteredProjectTeam, setFilteredProjectTeam] = useState([]);

    const handleModalClose = () => {
        setModalOpen(false);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    useEffect(() => {
        if (data) {
            const filteredData = data?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            setFilteredProjectTeam(filteredData);
        }
    }, [data, page, rowsPerPage]);

    return (
        <>
            <Box
                sx={{
                    borderTop: "1px solid #E4E4E4",
                    p: 1,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {/* <Box sx={{ display: "flex", justifyContent: "space-between", fontWeight: 500 }}>
                    Project Task
                </Box> */}
            </Box>
            <Box>
                <TableContainer
                    sx={{
                        width: "100%",
                        overflowX: "auto",
                        maxHeight: "50vh",
                    }}
                >
                    <Table stickyHeader aria-label="simple table">
                        <MiniTableHeader tableData={tableData} />
                        <TaskTableBody filledRows={filteredProjectTeam} rowsPerPage={rowsPerPage} />
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[10, 25, 50, 100]}
                    component="div"
                    count={data?.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>
        </>
    );
}

export default Task;

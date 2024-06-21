import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Table, TableContainer, TablePagination } from "@mui/material";
import MiniTableHeader from "../Common/MiniTableHeader";
import TaskTableBody from "./TaskTableBody";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";

const tableData = {
    columns: [
        "Task Date",
        "Project ID",
        "Task Description",
        // "R&D Classification",
        "Hourly Rate",
        "Task Effort(Hrs)",
        "Total Expense",
        "R&D Expense",
        "Created By",
        "Created Time",
        // "Modified By",
        // "Modified Time",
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
    details
}) {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [filteredProjectTask, setFilteredProjectTask] = useState([]);
    const [taskData, setTaskData] = useState([]);
    const [error, setError] = useState(null);
    const [totalTask, setTotalTask] = useState(0);
    const [loading, setLoading] = useState(false);

    const projectTask = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${BaseURL}/api/v1/projects/${localStorage.getItem(
                    "userid"
                )}/${details?.id}/tasks?page=${page}&limit=${rowsPerPage}`
            );
            setTaskData(response?.data?.data?.tasks || []);
            setTotalTask(response?.data?.data?.taskCount)
            setLoading(false);
        } catch (error) {
            setLoading(false);
            setError("An error occurred");
        }
    };

    // useEffect(() => {
    //     projectTask(page, rowsPerPage);
    // }, [details?.id, page, rowsPerPage]);

    useEffect(() => {
        projectTask();
    }, [details?.id, page, rowsPerPage]);

    const handleChangePage = (newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    useEffect(() => {
        if (taskData && taskData.length > 0) {
            const filteredData = taskData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
            setFilteredProjectTask(filteredData);
        }
    }, [taskData, page, rowsPerPage]);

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
                        <TaskTableBody filteredProjectTask={filteredProjectTask} rowsPerPage={rowsPerPage} />
                    </Table>
                    {loading && (
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                marginTop: "50px",
                                minHeight: "380px",
                            }}
                        >
                            <CircularProgress sx={{ color: "#00A398" }} />
                        </div>
                    )}
                    {filteredProjectTask.length === 0 && (
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                marginTop: "50px",
                                minHeight: "380px",
                            }}
                        >
                            No task found.
                        </div>
                    )}
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[10, 25, 50, 100]}
                    component="div"
                    count={totalTask}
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

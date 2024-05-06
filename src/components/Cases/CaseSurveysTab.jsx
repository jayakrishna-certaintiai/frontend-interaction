import React from "react";
import { Box, Table, TableContainer, TablePagination } from "@mui/material";
import UpdationDetails2 from "../Common/UpdationDetails2";
import MiniTableHeader from "../Common/MiniTableHeader";
import { HiFilter } from "react-icons/hi";
// import ContactsRndTableBody from "./ContactsRndTableBody";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import ContactsRndTableBody from "../ContactDetails/ContactsRndTableBody";

const tableData = {
    columns: [
        "Survey ID",
        "Status",
        "Sent By",
        "Sent Date",
        "Responded By",
        "Response Date",
        "Version",
        ""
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

const filterIcon = {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "32px",
    padding: "5px",
    marginRight: "16px",
};

const CaseSurvrysTab = ({ data, modifiedBy, latestUpdateTime }) => {
    const [ filteredCases, setFilteredCases ] = React.useState([]);
    const [ rowsPerPage, setRowsPerPage ] = React.useState(5);
    const [ page, setPage ] = React.useState(0);

    React.useEffect(() => {
        setFilteredCases(data.filter((_, index) => {
            return (index > ((0) * rowsPerPage)) && (index <= (1 * rowsPerPage));
        }));
    }, [ data ])

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
        setFilteredCases(data.filter((_, index) => {
            return (index >= ((newPage) * rowsPerPage)) && (index <= ((newPage + 1) * rowsPerPage));
        }));
    };


    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // setFilteredCases(data);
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
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <UpdationDetails2
                        items={data?.length}
                        latestUpdateTime={latestUpdateTime}
                        modifiedBy={modifiedBy}
                    />
                    {useHasAccessToFeature("F036", "P000000009") && (
                        <HiFilter style={filterIcon} />
                    )}
                </Box>
            </Box>
            <Box>
                <TableContainer
                    sx={{
                        width: "100%",
                        maxHeight: "50vh",
                        overflowX: "auto",
                        // scrollbarWidth: "none",
                        // msOverflowStyle: "none",
                        // "&::-webkit-scrollbar": {
                        //   display: "none",
                        // },
                    }}
                >
                    <Table stickyHeader aria-label="simple table">
                        <MiniTableHeader tableData={tableData} />
                        {
                            <ContactsRndTableBody filledRows={filteredCases} />
                        }
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[ 5, 10, 25 ]}
                    component="div"
                    count={data.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>
        </>
    );
};

export default CaseSurvrysTab;

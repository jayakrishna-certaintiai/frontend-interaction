import { Box, Button, TableContainer } from "@mui/material";
import MiniTableHeader2 from "./MiniTableHeader2";
import CCTableBody from "./CCTableBody";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { useEffect, useState } from "react";
import { Authorization_header } from "../../utils/helper/Constant";

const styles = {
    upperBox: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px",
        alignItems: "center",
        px: 3,
        py: 1,
        borderTop: "1px solid #E4E4E4",
    },
    updateInfo: {
        color: "#9F9F9F",
        fontSize: "12px",
    },
    editButton: {
        borderRadius: "20px",
        backgroundColor: "#00A398",
        color: "white",
        textTransform: "capitalize",
        height: "30px",
        "&:hover": { backgroundColor: "#00A398" },
    },
    editIcon: {
        fontSize: "20px",
        mr: 1,
    },
    tableContainer: {
        // width: "100%",
        flex: 1,
        overflowX: "auto",
        maxHeight: "30rem",
        overflowY: "auto",
    },
    addRowButton: {
        borderRadius: "20px",
        backgroundColor: "#00A398",
        color: "white",
        textTransform: "capitalize",
        height: "30px",
        marginLeft: "10px",
        "&:hover": { backgroundColor: "#00A398" },
    },
    modalBox: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
    },
    formControl: {
        width: '100%',
        mt: 2
    }
};

const tableData2 = {
    columns: ["Sr.No", "CC Mails", "Actions"],
    rows: [],
}

const tableData = {
    columns: ["Sr.No", "CC Mails"],
    rows: [],
}

const SurveyCC = ({ tab, subTab, companyId, projectId }) => {
    const [editMode, setEditMode] = useState(false);
    const [rows, setRows] = useState([]);
    const [updatedMail, setUpdatedMails] = useState([]);

    useEffect(() => {
        getMails();
    }, [subTab]);

    const getUpdatedMails = (mails) => {
        setUpdatedMails(mails);
    };

    useEffect(() => {
        while (rows.length < 5) {
            rows.push("");
        }
        setRows(rows);
    }, [rows])

    async function getMails() {
        let url;
        if (tab === "Account") {
            url = `${BaseURL}/api/v1/company/${companyId}/ccmails?purpose=${subTab.toUpperCase()}`;
        } else {
            url = `${BaseURL}/api/v1/project/${projectId}/ccmails?purpose=${subTab.toUpperCase()}`;
        }
        try {
            const response = await axios.get(url, Authorization_header());
            console.log(response?.data?.data?.ccmails);
            setRows(response?.data?.data?.ccmails);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            {console.log(subTab)}
            <Box sx={styles.upperBox}>
                <Button
                    variant="contained"
                    sx={styles.editButton}
                    onclick={() => (console.log("Edit Columns"))}>
                    Edit Mails
                </Button>
                <Button
                    variant="contained"
                    sx={styles.editButton}
                    onclick={() => (console.log("Added Survey CC"))}
                >
                    {`Add Mails`}
                </Button>
                <Button
                    variant="contained"
                    sx={styles.editButton}
                    onclick={() => (console.log("Remove Survey CC"))}
                >
                    {`Remove Mails`}
                </Button>

            </Box>
            <TableContainer sx={{ ...styles.tableContainer }}>
                <MiniTableHeader2 tableData={tableData} />
                <CCTableBody editMode={editMode} filledRows={rows} getUpdatedMails={getUpdatedMails} />
            </TableContainer>
        </>
    )
}

export default SurveyCC;
import { Box, Button, Modal, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import Certainityaiicon from '../../../assets/Certainityai-icon.png';



const style = {
    modalStyle: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 850,
        bgcolor: 'background.paper',
        boxShadow: 24,
        pt: 2,
        px: 4,
        pb: 3,
        borderRadius: '12px',
    },
    caseIds: {
        backgroundColor: '#808080',
        color: '#ffffff'
    }

};



const SurveysMailSendModal = ({ handleSendMail, selectedProjects, addNewInteractionFormik, confirmationModalOpen, handleConfimationModalClose, handleClose }) => {

    return (
        <Modal
            open={confirmationModalOpen}
            onClose={(_, reason) => {
                handleConfimationModalClose();
            }}
        >
            <Box sx={style.modalStyle}>
                <Box sx={{ borderRadius: "20px" }}><img src={Certainityaiicon} alt="image-certainity" width="60px" style={{ borderRadius: "12px" }} /></Box>

                <Box sx={{ marginTop: "10px" }}>
                    <Paper sx={{ padding: "10px", overflow: "hidden" }}>
                        <Typography sx={{ marginLeft: "2%", fontWeight: 800 }}>All Projects</Typography>
                        <TableContainer sx={{ borderRadius: "5px", maxHeight: 440 }}>
                            <Table sx={{ minWidth: 450, width: 450, margin: "auto" }} aria-label="simple table">
                                <TableHead sx={{ backgroundColor: "rgba(64, 64, 64, 0.1)" }}>
                                    <TableRow>
                                        <TableCell align="center">Project Name</TableCell>
                                        <TableCell align="center">Project Id</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody sx={{ marginLeft: "10%" }}>
                                    {console.log(selectedProjects)}
                                    {selectedProjects?.map((row, index) => (
                                        <TableRow
                                            key={row?.projectId}
                                        >
                                            <TableCell align="left">
                                                {row?.projectName || ""}
                                            </TableCell>
                                            <TableCell align="left">{row?.projectId || 0}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Box>
                <Box sx={{ marginTop: "10px" }}><Typography>Would you like to proceed with sending the surveys ? </Typography></Box>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Button variant="contained" style={{ backgroundColor: '#00A398', marginRight: '10px', borderRadius: "20px" }} onClick={handleConfimationModalClose}>Cancel</Button>
                    <Button variant="contained" style={{ backgroundColor: '#00A398', marginRight: '10px', borderRadius: "20px" }} onClick={() => {
                        handleSendMail(addNewInteractionFormik.values.interactionTo, addNewInteractionFormik.values.interactionDesc, addNewInteractionFormik.values.ccRecipients, selectedProjects);
                        handleConfimationModalClose();
                        handleClose();
                    }}>Send</Button>
                </Box>
            </Box>
        </Modal>
    )
}

export default SurveysMailSendModal;

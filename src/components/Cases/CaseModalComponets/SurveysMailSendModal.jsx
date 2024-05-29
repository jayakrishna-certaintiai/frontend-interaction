import { Box, Button, Modal, Typography } from "@mui/material";
import Certainityaiicon from '../../../assets/Certainityai-icon.png';

const style = {
    modalStyle: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 550,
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
                // handleConfimationModalClose;
            }}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={style.modalStyle}>
                <Box sx={{ borderRadius: "20px" }}><img src={Certainityaiicon} alt="image-certainity" width="60px" style={{ borderRadius: "12px" }} /></Box>
                <Box><Typography>Would you like to proceed with sending the surveys ? </Typography></Box>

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

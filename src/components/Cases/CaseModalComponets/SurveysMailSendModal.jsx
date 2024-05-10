import { Box, Button, Modal, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Certainityaiicon from '../../../assets/Certainityai-icon.jpg';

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

const SurveysMailSendModal = ({ surveyIds, mailModalOpen, projectManagers, projects, handleCaseExistModal, caseId, client }) => {
    const handleClose = () => {
        handleCaseExistModal(false);
    }

    const handleYes = () => {
        // forceCaseAdd();
        handleClose();
    };

    const handleNo = () => {
        handleClose();
    };

    return (
        <Modal
            open={mailModalOpen}
            onClose={(_, reason) => {
                // if (reason !== "backdropClick") {
                //     handleClose();
                // }
                handleClose();
            }}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={style.modalStyle}>
                <Box sx={{ borderRadius: "20px" }}><img src={Certainityaiicon} alt="image-certainity" width="60px" style={{ borderRadius: "12px" }} /></Box>
                <Typography id="modal-modal-title" variant="span" component="span">
                    {surveyIds.join(", ")}
                </Typography>
                <Typography id="modal-modal-title" variant="span" component="span">
                    {/* Existing Cases - {existCases?.map((caseItem, index) => {
                        return <span key={caseItem}><span style={style.caseIds}>[{caseItem}]</span> </span>
                    })} */}
                    has been successfully shared with
                </Typography>
                <Typography id="modal-modal-title" variant="span" component="span" >
                    {projectManagers.join(', ')}  for Project
                </Typography>
                <Typography id="modal-modal-title" variant="span" component="span" >
                    {projects.join(', ')}  for Project {"Pilot for IT"}
                </Typography>
                <br />
                <Typography id="modaal-modal-title" variant="p" component="p">Case No. {caseId}, Client - {client}</Typography>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Button variant="contained" style={{ backgroundColor: '#00A398', marginRight: '10px', borderRadius: "20px" }} onClick={handleYes}>Go To Surveys</Button>
                </Box>
            </Box>
        </Modal>
    )
}

export default SurveysMailSendModal;

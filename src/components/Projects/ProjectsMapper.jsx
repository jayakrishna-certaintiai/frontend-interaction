import { Box, Button, Typography } from '@mui/material';
import React, { useState } from 'react'

const styles ={
    upperBox: {
      display: "flex",
      justifyContent: "space-between",
      px: 2,
      py: 1,
      borderTop: "1px solid #E4E4E4",
    },
    flexBox: {
      display: "flex",
      flexDirection: "column",
      // borderBottom: "1px solid #E4E4E4",
    },
    flexBoxItem: {
      display: "flex",
      justifyContent: "space-between",
      mt: 1,
      gap: 2,
      px: 2,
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
  };

const ProjectsMapper = () => {
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({});
  return (
    <>
    <Box sx={styles.upperBox}>
        <Box>
            <Typography sx={styles.updateInfo}>
                Updated {}
            </Typography>
            <Typography sx={styles.updateInfo}>
            Updated by: {}
          </Typography>
        </Box>
        <>
        {editMode ? (
            <Box style={{ display: "flex", gap: "20px" }}>
                <Button
                variant="contained"
                sx={styles.editButton}
                onClick={() => setEditMode(false)}>
                    Cancel
                </Button>
                <Button
                  variant="contained"
                  sx={styles.editButton}
                  type="submit"
                >
                  Save Changes
                </Button>
            </Box>
        ):(
            <Button
                variant="contained"
                startIcon={<EditIcon sx={styles.editIcon} />}
                sx={styles.editButton}
                onClick={() => setEditMode(true)} 
                >Edit</Button>
        )}
        </>
    </Box>
    <Box sx={styles.flexBox}>
        <>
            
        </>
    </Box>
    </>
  )
}

export default ProjectsMapper
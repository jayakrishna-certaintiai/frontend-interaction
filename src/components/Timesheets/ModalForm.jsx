import React, { useState } from 'react';
import { Modal, Button, Select, MenuItem, FormControl, InputLabel, Box, Typography, Paper } from '@mui/material';

const ModalForm = ({ open, handleClose, handleSubmit }) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const onFormSubmit = (e) => {
    e.preventDefault();
    if (file && month && year) {
      handleSubmit({ file, month, year });
    } else {
      // Handle error (show error message or indicate missing fields)
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleClearFile = () => {
    setFile(null);
    setFileName('');
  };

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

  return (
    <Modal open={open} onClose={handleClose} sx={{display:"flex"}}>
      <Paper sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        padding: 4,
        boxShadow: 3,
        borderRadius: 2,
        margin: 'auto',
        maxWidth: '90%',
        width: 400
      }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Upload Form</Typography>
        <form onSubmit={onFormSubmit} style={{display:"flex", flexDirection:"column"}}>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Month</InputLabel>
            <Select
              value={month}
              label="Month"
              onChange={(e) => setMonth(e.target.value)}
            >
              {months.map((month, index) => (
                <MenuItem key={index} value={index + 1}>{month}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Year</InputLabel>
            <Select
              value={year}
              label="Year"
              onChange={(e) => setYear(e.target.value)}
            >
              {years.map((year) => (
                <MenuItem key={year} value={year}>{year}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="contained"
            component="label"
            sx={{ mb: 2 }}
          >
            {file ? `Change File (${fileName})` : "Upload File"}
            <input
              type="file"
              hidden
              onChange={handleFileChange}
            />
          </Button>
          {fileName && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" sx={{ flexGrow: 1 }}>{fileName}</Typography>
              <Button color="error" onClick={handleClearFile}>Clear</Button>
            </Box>
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
          >
            Submit
          </Button>
        </form>
      </Paper>
    </Modal>
  );
};

export default ModalForm;

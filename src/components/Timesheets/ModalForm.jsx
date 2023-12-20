import React, { useState } from 'react';
import { Modal, Button, TextField } from '@mui/material';

const ModalForm = ({ open, handleClose, handleSubmit }) => {
  const [file, setFile] = useState(null);
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const onFormSubmit = (e) => {
    e.preventDefault();
    handleSubmit({ file, month, year });
  };

  return (
    <Modal open={open} onClose={handleClose} sx={{backgroundColor:"white"}}> 
      <form onSubmit={onFormSubmit}>
        <TextField label="Month" value={month} onChange={(e) => setMonth(e.target.value)} />
        <TextField label="Year" value={year} onChange={(e) => setYear(e.target.value)} />
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <Button type="submit">Submit</Button>
      </form>
    </Modal>
  );
};

export default ModalForm;

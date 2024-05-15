import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';


const MultiLineTextField = ({ onChange }) => {
    return (
        <Box
            component="form"
            sx={{
                '& .MuiTextField-root': { m: 1, width: '100%' },
            }}
            noValidate
            autoComplete="off">
            <TextField
                id="outlined-multiline-static"
                label="Answer"
                multiline
                rows={4}

                onChange={onChange}
                width="100%"
            />
        </Box>
    )
}

export default MultiLineTextField

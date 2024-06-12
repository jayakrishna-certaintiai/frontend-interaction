import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

const EditMultiLineText = ({ onChange, value, editable, inputRef }) => {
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
                multiline
                rows={12}
                value={value}
                onChange={onChange}
                inputRef={inputRef}
                InputProps={{
                    readOnly: !editable,
                    sx: {
                        border: "none",
                    },
                }}
                sx={{
                    '& .MuiOutlinedInput-notchedOutline': {
                        border: "1.5px solid #E4E4E4",
                    }
                }}
            />
        </Box>
    );
}

export default EditMultiLineText;

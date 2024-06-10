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
                rows={20}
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
                    // backgroundColor: "#29B1A81A",                                   
                    '& .MuiOutlinedInput-notchedOutline': {
                        border: 'none',
                    }
                }}
            />
        </Box>
    );
}

export default EditMultiLineText;

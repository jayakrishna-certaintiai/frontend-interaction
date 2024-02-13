import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { Box, InputLabel } from "@mui/material";

const styles = {
    label: {
      color: "#404040",
      fontSize: "13px",
      fontWeight: "400",
    },
    boxStyle: { display: "flex", flexDirection: "column" },
  };

export default function SelectBox({label, array}) {
  return (
    <Box sx={styles.boxStyle}>
      <InputLabel sx={styles.label}>{label}</InputLabel>
      <Autocomplete
        disablePortal
        id="combo-box-demo"
        options={array}
        sx={{ width: 200 }}
        renderInput={(params) => (
          <TextField
            {...params}
            sx={{
              "& .MuiInputBase-root": {
                height: "32px",
                borderRadius: "20px",
                "& input": {
                  padding: "0 0px",
                  mt: -1,
                },
              },
            }}
          />
        )}
      />
    </Box>
  );
}

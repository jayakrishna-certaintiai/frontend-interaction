import { Chip, TextField } from "@mui/material";
import React, { useState } from "react";

export function EmailInput({ name, formik }) {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && inputValue) {
      // Prevent form submission on Enter key
      event.preventDefault();
      const newEmails = formik.values[name].includes(inputValue.trim())
        ? [...formik.values[name]]
        : [...formik.values[name], inputValue.trim()];
      formik.setFieldValue(name, newEmails);
      setInputValue("");
    }
  };

  const handleDelete = (emailToDelete) => () => {
    const newEmails = formik?.values[name]?.filter(
      (email) => email !== emailToDelete
    );
    formik.setFieldValue(name, newEmails);
  };

  return (
    <TextField
      variant="outlined"
      value={inputValue}
      onChange={(event) => setInputValue(event.target.value)}
      onKeyDown={handleKeyDown}
      fullWidth
      sx={{
        width: "600px",
        "& .MuiInputBase-root": {
          height: "40px",
          borderRadius: "20px",
        },
      }}
      InputProps={{
        startAdornment: formik.values[name]?.map((email, index) => (
          <Chip
            key={index}
            label={email}
            onDelete={handleDelete(email)}
            sx={{ mr: 1 }}
          />
        )),
      }}
      placeholder="Add email and press Enter..."
    />
  );
}

import React from "react";
import { InputLabel, Box, Typography } from "@mui/material";
import CustomAutocomplete from "../../Common/CustomAutocomplete";

const ClientSelect = ({ clients, company, setCompany, disabled, error }) => {
  return (
    <Box>
      <InputLabel
        sx={{ color: "#404040", fontSize: "14px", fontWeight: 600, mb: "5px" }}
      >
        Client
      </InputLabel>
      <CustomAutocomplete
        label=""
        placeholder="Select Client"
        options={clients?.map((client) => client?.companyName) ?? []}
        value={company}
        onChange={(event, newValue) => {
          setCompany(newValue ?? "");
        }}
        inputValue={company}
        onInputChange={(event, newInputValue) => {
          setCompany(newInputValue ?? "");
        }}
        disabled={disabled}
      />
      {error && <Typography color="error">{error}</Typography>}
    </Box>
  );
};

export default ClientSelect;

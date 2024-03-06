import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

const StatusSelector = ({ statuses, status, setStatus }) => (
  <>
    <FilterCustomAutocomplete
      label=""
      placeholder="Select Status"
      options={statuses?.map((status) => status) ?? []}
      value={status}
      onChange={(event, newValue) => {
        setStatus(newValue ?? "");
      }}
      inputValue={status}
      onInputChange={(event, newInputValue) => {
        setStatus(newInputValue ?? "");
      }}
      heading={"Status"}
    />
  </>
);

export default StatusSelector;

import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

const StatusSelector = ({ statuses, status, setStatus }) => (
  <>
    <FilterCustomAutocomplete
      label=""
      placeholder="Select Activity Status"
      options={statuses?.map((status) => status) ?? []}
      value={status}
      onChange={(event, newValue) => {
        setStatus(newValue ?? "");
      }}
      inputValue={status}
      onInputChange={(event, newInputValue) => {
        setStatus(newInputValue ?? "");
      }}
      heading={"Activity Status"}
    />
  </>
);

export default StatusSelector;

import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

function LocationFilter({ locations, location, setLocation, disabled }) {
  return (
    <>
      <FilterCustomAutocomplete
        label=""
        placeholder="Select Billing Country"
        options={locations?.map((location) => location) ?? []}
        value={location}
        onChange={(event, newValue) => {
          setLocation(newValue ?? "");
        }}
        inputValue={location}
        onInputChange={(event, newInputValue) => {
          setLocation(newInputValue ?? "");
        }}
        heading= {"Billing Country"}
      />
    </>
  );
}

export default LocationFilter;

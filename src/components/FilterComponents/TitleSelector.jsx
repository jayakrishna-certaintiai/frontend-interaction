import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

const TitleSelector = ({ employeeTitles, employeeTitleList, setEmployeeTitle }) => (
  <>
    <FilterCustomAutocomplete
      label=""
      placeholder="Select Title"
      options={employeeTitleList?.map((employeeTitles) => employeeTitles) ?? []}
      value={employeeTitles}
      onChange={(event, newValue) => {
        setEmployeeTitle(newValue ?? "");
      }}
      inputValue={employeeTitles}
      onInputChange={(event, newInputValue) => {
        setEmployeeTitle(newInputValue ?? "");
      }}
      heading={"Title"}
    />
  </>
);

export default TitleSelector;

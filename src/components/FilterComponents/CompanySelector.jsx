import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

function CompanySelector({ clients, company, setCompany }) {
  return (
    <>
    {console.log("changes in company :",company)}
      <FilterCustomAutocomplete
        label=""
        placeholder="Select Account"
        options={clients?.map((client) => client?.companyName) ?? []}
        value={company}
        onChange={(event, newValue) => {
          setCompany(newValue ?? "");
        }}
        inputValue={company}
        onInputChange={(event, newInputValue) => {
          setCompany(newInputValue ?? "");
        }}
        heading={"Account"}
      />
    </>
  );
}

export default CompanySelector;

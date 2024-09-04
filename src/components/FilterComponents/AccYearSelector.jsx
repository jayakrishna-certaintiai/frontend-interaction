import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

function AccYearSelector({
  accountingYear,
  setAccountingYear,
  disabled,
  error,
}) {
  return (
    <>
      <FilterCustomAutocomplete
        label=""
        placeholder="Select Fiscal Year"
        options={[
          "2010-11",
          "2011-12",
          "2012-13",
          "2013-14",
          "2014-15",
          "2015-16",
          "2016-17",
          "2017-18",
          "2018-19",
          "2019-20",
          "2020-21",
          "2021-22",
          "2022-23",
          "2023-24",
          "2024-25",
          "2025-26",
          "2026-27",
          "2027-28",
          "2028-29",
          "2029-30",
          "2030-31",
          "2031-32",
          "2032-33",
          "2033-34",
          "2034-35",
          "2035-36",
          "2036-37",
          "2037-38",
          "2038-39",
          "2039-40",
          "2040-41",
        ]}
        value={accountingYear}
        onChange={(event, newValue) => {
          setAccountingYear(newValue ?? "");
        }}
        inputValue={accountingYear}
        onInputChange={(event, newInputValue) => {
          setAccountingYear(newInputValue ?? "");
        }}
        heading={"Fiscal Year"}
      />
    </>
  );
}

export default AccYearSelector;

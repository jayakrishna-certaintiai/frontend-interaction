import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

function MonthSelector({ month, setMonth, disabled, error }) {
  return (
    <>
      <FilterCustomAutocomplete
        label=""
        placeholder="Select Month"
        options={[
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ]}
        value={month}
        onChange={(event, newValue) => {
          setMonth(newValue ?? "");
        }}
        inputValue={month}
        onInputChange={(event, newInputValue) => {
          setMonth(newInputValue ?? "");
        }}
        heading={"Month"}
      />
    </>
  );
}

export default MonthSelector;

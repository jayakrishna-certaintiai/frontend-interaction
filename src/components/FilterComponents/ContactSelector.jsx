import React from "react";
import FilterCustomAutocomplete from "../Common/FilterCustomAutocomplete";

function ContactSelector({ contacts, contact, setContact, heading }) {
  return (
    <>
      <FilterCustomAutocomplete
        label=""
        placeholder="Select Contact"
        options={
          contacts?.map(
            (contact) => contact?.firstName + " " + contact?.lastName
          ) ?? []
        }
        value={contact}
        onChange={(event, newValue) => {
            setContact(newValue ?? "");
        }}
        inputValue={contact}
        onInputChange={(event, newInputValue) => {
            setContact(newInputValue ?? "");
        }}
        heading={heading}
      />
    </>
  );
}

export default ContactSelector;

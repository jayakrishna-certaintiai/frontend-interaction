import { Box } from "@mui/material";
import React, { useContext, useState } from "react";
import { FilterListContext } from "../../context/FiltersListContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import TitleSelector from "../FilterComponents/TitleSelector";

const titles = ["Title1", "Title2", "Title3"];

function ContactFilters() {
  const { clientList } = useContext(FilterListContext);
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");

  return (
    <Box>
      <CompanySelector
        clients={clientList}
        company={company}
        setCompany={setCompany}
      />
      <TitleSelector titles={titles} title={title} setTitle={setTitle} />
    </Box>
  );
}

export default ContactFilters;

import React from "react";
import CompanySelector from "../FilterComponents/CompanySelector";
import ProjectSelector from "../FilterComponents/ProjectSelector";
import DocumentTypeSelector from "../FilterComponents/DocumentTypeSelector";
import UploadOnSelector from "../FilterComponents/UploadOnSelector";
import UploadBySelector from "../FilterComponents/UploadedBySelector";
import { Box } from "@mui/material";

function DocumentFilters() {
  return (
    <Box>
      <CompanySelector />
      <ProjectSelector />
      <DocumentTypeSelector />
      <UploadOnSelector />
      <UploadBySelector />
    </Box>
  );
}

export default DocumentFilters;

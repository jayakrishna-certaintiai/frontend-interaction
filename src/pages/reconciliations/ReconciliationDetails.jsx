import { Box, Paper } from "@mui/material";
import React from "react";
import SearchboxHeader from "../../components/Common/SearchboxHeader";
import SearchboxBody from "../../components/Common/SearchboxBody";
import InfoboxHeader from "../../components/Common/InfoboxHeader";
import ReconciliationInfoboxTable from "../../components/ReconciliationDetails/ReconciliationInfoboxTable";

const fieldMapping = {
  Field0: "info",
  Field1: "reconciliationId",
  Field2: "time",
  Field3: "timesheetId",
};

const data = [
  {
    info: "PR-000000049, Apple Inc.",
    reconciliationId: "WR-0007564",
    time: "26 hours",
    timesheetId: "TS_Oct23",
  },
  {
    info: "PR-000000050, Burlington Corp.",
    reconciliationId: "WR-0006483",
    time: "47 hours",
    timesheetId: "TS_Oct23",
  },
];

function ReconciliationDetails() {
  return (
    <>
      <Box
        sx={{ display: "flex", width: "95%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flex: 1,
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <SearchboxHeader type={"Open Reconciliations"} data={data}/>
          <SearchboxBody
            data={data}
            fieldMapping={fieldMapping}
            // onItemSelected={handleSelectedItem}
          />
        </Paper>
        <Box sx={{ flex: 3, display: "flex", flexDirection: "column" }}>
          <Paper
            elevation={3}
            sx={{
              borderRadius: "20px",
              mb: 3,
            }}
          >
            <InfoboxHeader head={"WR-0007564"} page={"reconciliations"} />
            <ReconciliationInfoboxTable/>
          </Paper>
          <Box sx={{ display: "flex", gap: "20px" }}>
            <Paper elevation={3} sx={{ borderRadius: "20px", flex: 1 }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad commodi doloribus cupiditate reiciendis animi fuga eos, cumque dicta! Architecto, ea.
            </Paper>
            <Paper
              elevation={3}
              sx={{ borderRadius: "20px", flex: 1 }}
            >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium dicta culpa incidunt officia magni maxime corporis? Quisquam ut sunt ipsa?
            </Paper>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ReconciliationDetails;

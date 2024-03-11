import { Box, Paper, Typography } from "@mui/material";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import React, { useState } from "react";

function Settings() {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <>
      <Box
        sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", mt: 3 }}
      >
        <Box
          sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px" }}
        >
          <Paper
            sx={{
              boxShadow: "0px 3px 6px #0000001F",
              display: "flex",
              flexDirection: "column",
              width: "20%",
              borderRadius: "20px",
              height: "100vh",
              overflowY: "auto",
            }}
          >
            <Typography variant="h5" gutterBottom>
              Settings
            </Typography>
            <Tabs
              orientation="vertical"
              value={selectedTab}
              onChange={handleTabChange}
              sx={{ borderRight: 1, borderColor: 'divider', justifyContent: 'flex-start' }}
              textColor="#404040"
              indicatorColor="rgba(0,163,152, 0.1)"
            >
              <Tab
                label="Tool Settings"
                sx={{
                  typography: 'body1',
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: selectedTab === 0 ? 'rgba(0,163,152, 0.1)' : 'inherit',
                  justifyContent: 'start',
                  display: 'flex',
                  flexDirection: 'row-reverse',
                }}
                style={{
                  textTransform: 'capitalize'
                }}
              />
              <Tab
                label="User Management"
                sx={{
                  typography: 'body1',
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: selectedTab === 1 ? 'rgba(0,163,152, 0.1)' : 'inherit',
                  justifyContent: 'start',
                  display: 'flex',
                  flexDirection: 'row-reverse',
                }}
                style={{
                  textTransform: 'capitalize'
                }}
              />
              <Tab
                label="User Role Management"
                sx={{
                  typography: 'body1',
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: selectedTab === 2 ? 'rgba(0,163,152, 0.1)' : 'inherit',
                  justifyContent: 'start',
                  display: 'flex',
                  flexDirection: 'row-reverse',
                }}
                style={{
                  textTransform: 'capitalize'
                }}
              />
              <Tab
                label="Alert Management"
                sx={{
                  typography: 'body1',
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: selectedTab === 3 ? 'rgba(0,163,152, 0.1)' : 'inherit',
                  justifyContent: 'start',
                  display: 'flex',
                  flexDirection: 'row-reverse',
                }}
                style={{
                  textTransform: 'capitalize'
                }}
              />
              <Tab
                label="Company Profile Management"
                sx={{
                  typography: 'body1',
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: selectedTab === 4 ? 'rgba(0,163,152, 0.1)' : 'inherit',
                  textAlign: 'left',
                  justifyContent: 'start',
                  display: 'flex',
                  flexDirection: 'row-reverse',
                }}
                style={{
                  textTransform: 'capitalize'
                }}
              />
              {/* Add more tabs as needed */}
            </Tabs>
          </Paper>
          <Paper
            sx={{
              boxShadow: "0px 3px 6px #0000001F",
              display: "flex",
              flexDirection: "column",
              width: "80%",
              borderRadius: "20px",
              height: "100vh",
              overflowY: "auto",
            }}
          >
            {/* Content of the selected tab */}
            {selectedTab === 0 && (
              <div>
                <Typography variant="h6">Tool Settings</Typography>
                <Typography variant="body1">Coming Soon</Typography>
              </div>
            )}
            {selectedTab === 1 && (
              <div>
                <Typography variant="h6">User Management</Typography>
                <Typography variant="body1">Coming Soon</Typography>
              </div>
            )}
            {selectedTab === 2 && (
              <div>
                <Typography variant="h6">User Role Management</Typography>
                <Typography variant="body1">Coming Soon</Typography>
              </div>
            )}
            {selectedTab === 3 && (
              <div>
                <Typography variant="h6">Alert Management</Typography>
                <Typography variant="body1">Coming Soon</Typography>
              </div>
            )}
            {selectedTab === 4 && (
              <div>
                <Typography variant="h6">Company Profile Management</Typography>
                <Typography variant="body1">Coming Soon</Typography>
              </div>
            )}
            {/* Add more content for each tab */}
          </Paper>
        </Box>
      </Box>
    </>
  );
}

export default Settings;

import React, { useState } from 'react';
import { Box, FormControl, MenuItem, Select, Chip } from '@mui/material';

function ProjectSelector({ project = [], companyProjects = [], setProject }) {
  const initialHeight = 30;
  const [selectHeight, setSelectHeight] = useState(initialHeight);

  const companyArray = Array.isArray(project) ? project : [];

  const updateHeight = (selectedCompanies) => {
    const newHeight = selectedCompanies.length > 0
      ? Math.min(80, initialHeight + selectedCompanies.length * 20)
      : initialHeight;
    setSelectHeight(newHeight);
  };

  const handleCompanyChange = (event) => {
    const selectedCompanies = event.target.value || [];
    setProject(selectedCompanies);
    console.log("Selected  ..project :", selectedCompanies);
    updateHeight(selectedCompanies);
  };

  const handleDelete = (companyToRemove) => () => {
    setProject((prev) => {
      const updated = prev.filter((comp) => comp !== companyToRemove);
      updateHeight(updated);
      return updated;
    });
  };

  return (
    <FormControl
      sx={{
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid #E4E4E4',
        height: `${selectHeight}px`,
        position: 'relative',
      }}
      fullWidth
    >
      <Select
        multiple
        value={companyArray}
        onChange={handleCompanyChange}
        renderValue={(selected) => (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
              maxHeight: 80,
              overflowY: 'auto',
              padding: '0',
            }}
          >
            {selected.map((project) => (
              <Chip
                key={project.projectName}
                label={project.projectName || 'Unknown'}
                // onDelete={handleDelete(project)}
                sx={{
                  margin: '1.5px',
                }}
              />
            ))}
          </Box>
        )}
        sx={{
          '& .MuiSelect-select': {
            padding: '8px',
            borderRadius: '20px',
            border: 'none',
            '&:focus': {
              border: 'none',
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none',
          },
        }}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 300,
              overflowY: 'auto',
              marginTop: "-10px",
            },
          },
        }}
      >
        {companyProjects?.map((project) => (
          <MenuItem key={project.projectName} value={project} sx={{ fontSize: "0.875rem", width: "20px", paddingLeft: 1 }}>
            {project.projectName}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default ProjectSelector;

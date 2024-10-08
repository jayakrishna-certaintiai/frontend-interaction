import React, { useState, useEffect } from 'react';
import { Box, FormControl, MenuItem, Select, Chip } from '@mui/material';
import PropTypes from 'prop-types';

function ProjectSelector({ caseProjectNames = [], caseProjectNamesList = [], setCaseProjectNames }) {
  const initialHeight = 30;
  const [selectHeight, setSelectHeight] = useState(initialHeight);

  const safeEmployeeRolesList = Array.isArray(caseProjectNamesList) ? caseProjectNamesList : [];

  const updateHeight = (selectedRoles) => {
    setSelectHeight(selectedRoles.length > 0 ? Math.min(80, initialHeight + selectedRoles.length * 20) : initialHeight);
  };

  const handleRoleChange = (event) => {
    const selectedRoles = event.target.value || [];
    setCaseProjectNames(selectedRoles);
    updateHeight(selectedRoles);
  };

  const handleDelete = (roleToRemove) => () => {
    setCaseProjectNames((prev) => {
      const updated = prev.filter((role) => role !== roleToRemove);
      updateHeight(updated);
      return updated;
    });
  };

  useEffect(() => {
    updateHeight(caseProjectNames);
  }, [caseProjectNames]);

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
        value={caseProjectNames}
        onChange={handleRoleChange}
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
            {selected.map((value) => (
              <Chip
                key={value}
                label={value}
                // onDelete={handleDelete(value)}
                sx={{ margin: '1.5px' }}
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
      >
        {safeEmployeeRolesList.map((role) => (
          <MenuItem key={role} value={role} sx={{ fontSize: "0.875rem", paddingLeft: 1 }}>
            {role}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

ProjectSelector.propTypes = {
  caseProjectNames: PropTypes.arrayOf(PropTypes.string),
  caseProjectNamesList: PropTypes.arrayOf(PropTypes.string),
  setCaseProjectNames: PropTypes.func.isRequired,
};

export default ProjectSelector;

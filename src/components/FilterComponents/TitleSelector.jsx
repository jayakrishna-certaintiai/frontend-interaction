import React, { useState, useEffect } from 'react';
import { Box, FormControl, MenuItem, Select, Chip } from '@mui/material';
import PropTypes from 'prop-types';

function TitleSelector({ employeeRoles = [], employeeRolesList = [], setEmployeeTitle }) {
  const initialHeight = 30;
  const [selectHeight, setSelectHeight] = useState(initialHeight);

  // Ensure employeeRolesList is always an array
  const safeEmployeeRolesList = Array.isArray(employeeRolesList) ? employeeRolesList : [];

  // Update height based on selected roles
  const updateHeight = (selectedRoles) => {
    setSelectHeight(selectedRoles.length > 0 ? Math.min(80, initialHeight + selectedRoles.length * 20) : initialHeight);
  };

  // Handle change in selected roles
  const handleRoleChange = (event) => {
    const selectedRoles = event.target.value || [];
    setEmployeeTitle(selectedRoles);
    updateHeight(selectedRoles);
  };

  // Handle delete of a selected role
  const handleDelete = (roleToRemove) => () => {
    setEmployeeTitle((prev) => {
      const updated = prev.filter((role) => role !== roleToRemove);
      updateHeight(updated);
      return updated;
    });
  };

  // Synchronize select height when employeeRoles change
  useEffect(() => {
    updateHeight(employeeRoles);
  }, [employeeRoles]);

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
        value={employeeRoles}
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
          <MenuItem key={role} value={role}>
            {role}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

// Adding PropTypes for type checking
TitleSelector.propTypes = {
  employeeRoles: PropTypes.arrayOf(PropTypes.string),
  employeeRolesList: PropTypes.arrayOf(PropTypes.string),
  setEmployeeTitle: PropTypes.func.isRequired,
};

export default TitleSelector;

import { TableBody, TableCell, TableRow } from '@mui/material';
import React, { useEffect } from 'react';
import InputBox from '../Common/InputBox';

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 1,
  fontSize: "12px",
};

const ProjectsMapperTableBody = ({ filledRows = [], editMode, addProjectsFormik, projectsMapperData = [] }) => {

  // Ensure `filledRows` has at least as many rows as `projectsMapperData`
  let rows = [];

  useEffect(() => {
    if (projectsMapperData) {
      rows = [...projectsMapperData]
    }
  }, [projectsMapperData])
  
  return (
    <TableBody>
      {/* {console.log("project Mapper data in ProjectsMapperTableBody", projectsMapperData, rows)} */}

      {projectsMapperData.map((row, rowIndex) => {
        // Ensure `rows[rowIndex]` is defined
        const currentRow = rows[rowIndex] || {};
        
        return (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...cellStyle, borderLeft: "1px solid #ddd" }}>
              {rowIndex + 1}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row.column || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, px: "0" }}>
             
              {editMode ? (
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name={row?.sheetColumnName}
                  label=""
                  value={currentRow.sheetColumn || ""}
                  onChange={(e) => {
                    const updatedRows = [...rows];
                    updatedRows[rowIndex] = { ...updatedRows[rowIndex], sheetColumn: e.target.value };
                    addProjectsFormik.setFieldValue('rows', updatedRows);
                  }}
                  sx={{ mx: "0" }}
                />
              ) : (
                row.sheetColumnName
              )}
            </TableCell>
            <TableCell sx={cellStyle}>
              {editMode ? (
                <input
                  type="checkbox"
                  checked={currentRow.active || false}
                  onChange={(e) => {
                    const updatedRows = [...rows];
                    updatedRows[rowIndex] = { ...updatedRows[rowIndex], active: e.target.checked };
                    addProjectsFormik.setFieldValue('rows', updatedRows);
                  }}
                />
              ) : currentRow.active ? 'Yes' : 'No'}
            </TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  );
};

export default ProjectsMapperTableBody;

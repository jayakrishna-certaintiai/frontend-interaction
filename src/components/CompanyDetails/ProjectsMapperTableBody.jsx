import { TableBody, TableCell, TableRow } from '@mui/material';
import React, { useEffect, useState } from 'react';
import InputBox from '../Common/InputBox';

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 1,
  fontSize: "12px",
};

const ProjectsMapperTableBody = ({ editMode, addProjectsFormik, projectsMapperData = [] }) => {

  // Ensure `filledRows` has at least as many rows as `projectsMapperData`
  let [rows, setRows] = useState([]);

  useEffect(() => {
    if (projectsMapperData) {
      // rows = [...projectsMapperData]
      setRows([...projectsMapperData]);
    }
  }, [projectsMapperData])

  // useEffect(() => {
  //   console.log("rows",rows);
  // }, [rows])
  
  return (
    <TableBody>
      {/* {console.log("project Mapper data in ProjectsMapperTableBody", projectsMapperData, rows)} */}

      {rows?.map((row, rowIndex) => {
        // Ensure `rows[rowIndex]` is defined
        const currentRow = rows && rows[rowIndex] || {};
        
        return (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...cellStyle, borderLeft: "1px solid #ddd" }}>
              {rowIndex + 1}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row.column || ""}
            </TableCell>
            {/* {console.log("currentRow :", currentRow, rowIndex) */}
            
            <TableCell sx={{ ...cellStyle, px: "0" }}>
             
              {editMode ? (
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name={row?.sheetColumnName}
                  label=""
                  value={row.sheetColumn || ""}
                  onChange={(e) => {
                    console.log("e.target.value :", e.target.value);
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
              {/* {console.log()} */}
              {editMode ? (
                <input
                  type="checkbox"
                  checked={currentRow.active || false}
                  onChange={(e) => {
                    console.log("e.target.checked :", e.target.checked);
                    console.log("currentRow.active", currentRow?.active);
                    const updatedRows = [...rows];
                    updatedRows[rowIndex] = { ...updatedRows[rowIndex], active: e.target.checked };
                    setRows(updatedRows);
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

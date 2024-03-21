import React from "react";
import {
  TableBody,
  TableRow,
  TableCell,
  Checkbox,
  Typography,
} from "@mui/material";
import { wrapText } from "../../../utils/helper/WrapText";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 0.5,
  fontSize: "13px",
  fontWeight: "400",
};

const headerCheckboxStyle = {
  color: "#00A398",
  "&.Mui-checked": { color: "#00A398" },
};

function UserRoleManagementTableBody({ selectedRole = [], edit }) {
  return (
    <>
      <TableBody>
        {selectedRole?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              <Typography sx={{ color: "#404040", fontSize: "13px" }}>
                {row?.feature}
              </Typography>
              {/* <Typography sx={{ color: "#9F9F9F", fontSize: "13px" }}>
                {wrapText(row?.description)}
              </Typography> */}
            </TableCell>
            {row?.permissions?.map((item, index) => (
              <TableCell key={index} sx={cellStyle}>
                <Checkbox
                  sx={headerCheckboxStyle}
                  checked={item.status}
                  disabled={!edit}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default UserRoleManagementTableBody;

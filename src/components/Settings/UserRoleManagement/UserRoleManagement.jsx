import {
  Box,
  InputAdornment,
  InputBase,
  Table,
  TableContainer,
  Typography,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import FilledButton from "../../button/FilledButton";
import SelectBox from "../../Common/SelectBox";
import * as yup from "yup";
import { useFormik } from "formik";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import TableHeader2 from "../../Common/TableHeader2";
import { userRoleTableData } from "../../../constants/userRoleTableData";
import UserRoleManagementTableBody from "./UserRoleManagementTableBody";
import UserRoleManagementModal from "./UserRoleManagementModal";
import { useHasAccessToFeature } from "../../../utils/helper/HasAccessToFeature";
import { FilterListContext } from "../../../context/FiltersListContext";
import axios from "axios";
import { BaseURL } from "../../../constants/Baseurl";

const validationSchema = yup.object({
  userRole: yup
    .string("Select Your User Role")
    .required("User Role is required"),
});

const styles = {
  box1Style: {
    display: "flex",
    justifyContent: "space-between",
    p: 2,
    borderBottom: "1px solid #E4E4E4",
    alignItems: "center",
  },
  newCompanyButtonStyle: {
    textTransform: "capitalize",
    borderRadius: "20px",
    backgroundColor: "#00A398",
    mr: 2,
    "&:hover": {
      backgroundColor: "#00A398",
    },
  },
  iconStyle: { fontSize: "17px", marginRight: "3px" },
  searchIconStyle: {
    color: "#9F9F9F",
    ml: "3px",
    mr: "-3px",
    width: "20px",
    height: "20px",
  },
  inputStyle: {
    borderRadius: "20px",
    width: "30%",
    height: "40px",
    border: "1px solid #9F9F9F",
    mr: 2,
  },
};

function UserRoleManagement() {
  const { userRolesList } = useContext(FilterListContext);
  const [isEditMode, setIsEditMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [userRolesInfo, setUserRolesInfo] = useState([]);
  const [selectedRole, setSelectedRole] = useState([]);

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleCancelClick = () => {
    setIsEditMode(false);
  };

  const handleSaveChangesClick = () => {
    setIsEditMode(false);
  };

  const handleUploadClick = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };
  const selectRoleFormik = useFormik({
    initialValues: {
      // userRole: "R00000001",
      userRole: null,
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });
  

  const fetchUserRolesInfo = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/users/settings/get-roles-info`
      );
      setUserRolesInfo(response.data.data);
      selectRoleFormik.setFieldValue(
        "userRole",
        response.data.data[0]?.roleId
      );
      console.log(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUserRolesInfo();
  }, []);

  const isCreate = useHasAccessToFeature("F002", "P000000007");
  const isUpdate = useHasAccessToFeature("F002", "P000000001");
  const isSearch = useHasAccessToFeature("F002", "P000000009");

  useEffect(() => {
    if (userRolesInfo.length > 0) {
      console.log(selectRoleFormik.values.userRole);
      const selectedRoleObj = userRolesInfo?.find(
        (item) => item?.roleId === selectRoleFormik.values.userRole
      );
      setSelectedRole(selectedRoleObj ? selectedRoleObj?.roleFeatures : []);
      console.log(selectedRoleObj?.roleFeatures);
    }
  }, [selectRoleFormik.values.userRole]);

  return (
    <>
      <Box sx={styles.box1Style}>
        <Typography sx={{ fontSize: "23px", fontWeight: "500" }}>
          User Role Management
        </Typography>
        {isCreate && (
          <FilledButton
            btnname={"Create New User Role"}
            onClick={handleUploadClick}
            width="200px"
          />
        )}
        <UserRoleManagementModal
          open={modalOpen}
          handleClose={handleModalClose}
        />
      </Box>
      <Box sx={styles.box1Style}>
        {useHasAccessToFeature("F002", "P000000008") && (
          <SelectBox
            label="User Role"
            name="userRole"
            formik={selectRoleFormik}
            selectOptions={userRolesList?.map((item) => ({
              id: item.roleId,
              name: item.role,
            }))}
          />
        )}
        {isUpdate && (
          <>
            {!isEditMode ? (
              <FilledButton
                btnname={"Edit"}
                onClick={handleEditClick}
                Icon={<EditIcon />}
              />
            ) : (
              <>
                <Box sx={{ display: "flex", gap: "10px" }}>
                  <FilledButton
                    btnname={"Cancel"}
                    onClick={handleCancelClick}
                    color="#9F9F9F"
                    Icon={<></>}
                  />
                  <FilledButton
                    btnname={"Save Changes"}
                    onClick={handleSaveChangesClick}
                    Icon={<></>}
                    width= "130px"
                  />
                </Box>
              </>
            )}
          </>
        )}
      </Box>
      <Box>
        <Box sx={{ ...styles.box1Style, py: 1 }}>
          <Typography sx={{ fontSize: "13px", fontWeight: 500 }}>
            Modify Access
          </Typography>
          {isSearch && (
            <InputBase
              type="text"
              placeholder="Search Feature..."
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon sx={styles.searchIconStyle} />
                </InputAdornment>
              }
              sx={styles.inputStyle}
            />
          )}
        </Box>
        {useHasAccessToFeature("F002", "P000000008") && (
          <Box>
            <TableContainer
              sx={{
                width: "100%",
                maxHeight: "66.5vh",
                overflowX: "auto",
              }}
            >
              <Table
                sx={{ minWidth: 650 }}
                aria-label="simple table"
                stickyHeader
              >
                <TableHeader2 tableData={userRoleTableData} />
                <UserRoleManagementTableBody
                  edit={isEditMode}
                  // filledRows={userRoleTableData}
                  selectedRole={selectedRole}
                />
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>
    </>
  );
}

export default UserRoleManagement;

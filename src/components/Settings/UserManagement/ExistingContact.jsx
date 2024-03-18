import React, { useEffect } from "react";
import * as yup from "yup";
import { useFormik } from "formik";
import SelectBox from "../../Common/SelectBox";
import { Box, Button } from "@mui/material";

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
    alignItems: "center",
  },
  buttonBox: {
    mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
  },
  buttonStyle: {
    mr: 1,
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#9F9F9F",
    "&:hover": { backgroundColor: "#9F9F9F" },
  },
  uploadButtonStyle: {
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#00A398",
    "&:hover": { backgroundColor: "#00A398" },
  },
};
const titles = [
  "CTO",
  "President",
  "VP",
  "Director",
  "Manager",
  "Team Lead",
  "Senior Engineer",
  "Engineer",
  "Consultant",
  "Intern",
];

function ExistingContact({ contactList, handleClose }) {
  const addExistingContactFormik = useFormik({
    initialValues: {
      userRole: null,
      contact: null,
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  useEffect(() => {
    console.log(addExistingContactFormik.values);
  }, [addExistingContactFormik.values]);

  return (
    <form onSubmit={addExistingContactFormik.handleSubmit}>
      <Box sx={styles.box1Style}>
        <SelectBox
          label="Pick a Contact"
          name="contact"
          formik={addExistingContactFormik}
          selectOptions={contactList?.map((item) => ({
            id: item.contactId,
            name: item.firstName + " " + item.lastName,
          }))}
        />
        <SelectBox
          label="User Role"
          name="userRole"
          formik={addExistingContactFormik}
          selectOptions={titles?.map((item) => ({
            id: item,
            name: item,
          }))}
          required={true}
        />
      </Box>
      <Box sx={styles.buttonBox}>
        <Button
          variant="contained"
          sx={styles.buttonStyle}
          onClick={handleClose}
        >
          Cancel
        </Button>
        <Button variant="contained" sx={styles.uploadButtonStyle} type="submit">
          Add User
        </Button>
      </Box>
    </form>
  );
}

export default ExistingContact;

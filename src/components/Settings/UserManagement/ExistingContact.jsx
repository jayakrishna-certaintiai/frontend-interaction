import React from "react";
import * as yup from "yup";
import { useFormik } from "formik";
import SelectBox from "../../Common/SelectBox";
import { Box } from "@mui/material";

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

function ExistingContact({ contactList }) {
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

  return (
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
  );
}

export default ExistingContact;

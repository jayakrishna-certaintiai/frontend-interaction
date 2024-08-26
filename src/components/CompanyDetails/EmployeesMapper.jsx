import { Box, Button, Container, Grid, Paper, Typography } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react'
import WagesContext from '../../context/WagesContext';
import EditIcon from "@mui/icons-material/Edit";
import InputBox from '../Common/InputBox';
import { useFormik } from 'formik';

const styles = {
    upperBox: {
        display: "flex",
        justifyContent: "space-between",
        px: 2,
        py: 1,
        borderTop: "1px solid #E4E4E4",
    },
    flexBox: {
        display: "flex",
        flexDirection: "column",
        // borderBottom: "1px solid #E4E4E4",
    },
    flexBoxItem: {
        display: "flex",
        justifyContent: "space-between",
        mt: 1,
        gap: 2,
        px: 2,
    },
    updateInfo: {
        color: "#9F9F9F",
        fontSize: "12px",
    },
    editButton: {
        borderRadius: "20px",
        backgroundColor: "#00A398",
        color: "white",
        textTransform: "capitalize",
        height: "30px",
        "&:hover": { backgroundColor: "#00A398" },
    },
    editIcon: {
        fontSize: "20px",
        mr: 1,
    },
};

const EmployeesMapper = ({ companyId }) => {
    const [editMode, setEditMode] = useState(false);
    const { employeesMapperData, fetchEmployeesMapperAttributes, postEmployeesMapperAttributes } = useContext(WagesContext);
    const addProjectsFormik = useFormik({ initialValues: employeesMapperData });

    useEffect(() => {

        const keys = Object.keys(employeesMapperData);
        const newProjectsObj = {};
        keys.forEach((key) => {
            newProjectsObj[key] = employeesMapperData[key];
        });
    }, [employeesMapperData])

    useEffect(() => {
        fetchEmployeesMapperAttributes(companyId);
    }, [editMode])

    return (
        <>
            <Paper>
                <form onSubmit={(e) => {
                    e.preventDefault();

                    setEditMode(false);
                    postEmployeesMapperAttributes(companyId, addProjectsFormik.values);
                    addProjectsFormik.handleSubmit();
                }}>
                    <Box sx={styles.upperBox}>
                        <Box>
                            <Typography sx={styles.updateInfo}>
                                Updated { }
                            </Typography>
                            <Typography sx={styles.updateInfo}>
                                Updated by: { }
                            </Typography>
                        </Box>
                        <>
                            {editMode ? (
                                <Box style={{ display: "flex", gap: "20px" }}>
                                    <Button
                                        variant="contained"
                                        sx={styles.editButton}
                                        onClick={() => setEditMode(false)}>
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="contained"
                                        sx={styles.editButton}
                                        type="submit"
                                    >
                                        Save Changes
                                    </Button>
                                </Box>
                            ) : (
                                <Button
                                    variant="contained"
                                    startIcon={<EditIcon sx={styles.editIcon} />}
                                    sx={styles.editButton}
                                    onClick={() => setEditMode(true)}
                                >Edit</Button>
                            )}
                        </>
                    </Box>

                    <Container>
                        <Grid container>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="employeeid"
                                    label="Employee ID"
                                    required={true}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="employeetitle"
                                    label="Employee Title"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="employementtype"
                                    label="Employement Type"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="firstname"
                                    label="First Name"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="middlename"
                                    label="Middle Name"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="lastname"
                                    label="Last Name"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="email"
                                    label="Email"
                                    required={true}
                                    type="email"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="phone"
                                    label="Phone"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="projectcode"
                                    label="Project Code"
                                    required={true}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="projectrole"
                                    label="Project Role"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="startdate"
                                    label="Start Date"
                                    required={false}
                                    type="date"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="enddate"
                                    label="End Date"
                                    required={false}
                                    type="date"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="address"
                                    label="Address"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="language"
                                    label="Language"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="status"
                                    label="Status"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="statusdate"
                                    label="Status Date"
                                    required={false}
                                    type="date"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="city"
                                    label="City"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="state"
                                    label="State"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="zipcode"
                                    label="Zipcode"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                            <Grid item sm={4}>
                                <InputBox
                                    disabled={!editMode}
                                    formik={addProjectsFormik}
                                    name="description"
                                    label="Description"
                                    required={false}
                                    type="text"
                                />
                            </Grid>
                        </Grid>
                    </Container>
                </form>
            </Paper>
        </>
    )
}

export default EmployeesMapper
import { Box, Button, Container, Grid, Paper, Typography } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react'
import MapperContext from '../../context/MapperContext';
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

const ProjectsMapper = ({ companyId }) => {
  const [editMode, setEditMode] = useState(false);
  const { projectsMapperData, fetchProjectsMapperAttributes, postProjectsMapperAttributes } = useContext(MapperContext);
  const addProjectsFormik = useFormik({ initialValues: projectsMapperData });

  useEffect(() => {
 
    const keys = Object.keys(projectsMapperData);
    const newProjectsObj = {};
    keys.forEach((key) => {
      newProjectsObj[key] = projectsMapperData[key];
    });
  }, [projectsMapperData])

  useEffect(() => {
    fetchProjectsMapperAttributes(companyId);
  }, [editMode])

  return (
    <>
      <Paper>
        <form onSubmit={(e) => {
          e.preventDefault();
  
          setEditMode(false);
          postProjectsMapperAttributes(companyId,addProjectsFormik.values);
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
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectname"
                  label="Project Name"
                  required={true}
                  type='text'
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectcode"
                  label="Project Code"
                  required={true}
                  type="text"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="accountingyear"
                  label="Accounting Year"
                  required={true}
                  type="text"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projecttype"
                  label="Project Type"
                  type='text'
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectportfolio"
                  label="Project Portfolio"
                  type="text"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="description"
                  label="Description"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="notes"
                  label="Notes"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="startdate"
                  label="Start Date"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="enddate"
                  label="End Date"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="plannedduration"
                  label="Planned Duration"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="actualstartdate"
                  label="Actual Start Date"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="actualenddate"
                  label="Actual End Date"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="actualduration"
                  label="Actual Duration"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectsindustry"
                  label="Projects Industry"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="natureofproject"
                  label="Nature of Project"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="successcriteria"
                  label="Success Criteria"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="techstack"
                  label="Tech Stack"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectstatus"
                  label="Project Status"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectmanagerid"
                  label="Project Manager ID"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="projectmanager"
                  label="Project Manager"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="spocname"
                  label="SPOC Name"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="spocemail"
                  label="SPOC Email"
                />
              </Grid>
              <Grid item sm="4">
                <InputBox
                  disabled={!editMode}
                  formik={addProjectsFormik}
                  name="technicalcontact"
                  label="Technical Contact"
                />
              </Grid>
            </Grid>
          </Container>
        </form>
      </Paper>
    </>
  )
}

export default ProjectsMapper
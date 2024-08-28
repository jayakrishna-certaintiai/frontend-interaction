// // import { Box, Button, Container, Grid, Paper, Table, TableContainer, Typography } from '@mui/material';
// // import React, { useContext, useEffect, useState } from 'react'
// // import MapperContext from '../../context/MapperContext';
// // import EditIcon from "@mui/icons-material/Edit";
// // import InputBox from '../Common/InputBox';
// // import { useFormik } from 'formik';
// // import MiniTableHeader from '../Common/MiniTableHeader';
// // import ProjectsMapperTableBody from './ProjectsMapperTableBody';

// // const styles = {
// //   upperBox: {
// //     display: "flex",
// //     justifyContent: "space-between",
// //     px: 2,
// //     py: 1,
// //     borderTop: "1px solid #E4E4E4",
// //   },
// //   flexBox: {
// //     display: "flex",
// //     flexDirection: "column",
// //     // borderBottom: "1px solid #E4E4E4",
// //   },
// //   flexBoxItem: {
// //     display: "flex",
// //     justifyContent: "space-between",
// //     mt: 1,
// //     gap: 2,
// //     px: 2,
// //   },
// //   updateInfo: {
// //     color: "#9F9F9F",
// //     fontSize: "12px",
// //   },
// //   editButton: {
// //     borderRadius: "20px",
// //     backgroundColor: "#00A398",
// //     color: "white",
// //     textTransform: "capitalize",
// //     height: "30px",
// //     "&:hover": { backgroundColor: "#00A398" },
// //   },
// //   editIcon: {
// //     fontSize: "20px",
// //     mr: 1,
// //   },
// //   tableContainer: {
// //     width: "100%",
// //     overflowX: "auto",
// //     maxHeight: "20rem", // Setting max height to 20rem
// //     overflowY: "auto", // Enable vertical scrolling
// //   },
// // };

// // const ProjectsMapper = ({ companyId }) => {
// //   const [editMode, setEditMode] = useState(false);
// //   const { projectsMapperData, fetchProjectsMapperAttributes, postProjectsMapperAttributes } = useContext(MapperContext);
// //   const addProjectsFormik = useFormik({ initialValues: projectsMapperData });

// //   const tableData = {
// //     columns: ["Sr.No", "Attributes", "Sheet Columns", "Active"],
// //     rows: [{
// //       attribute: "projectname",
// //       sheetColumn: "Project Name",
// //       active: true,
// //     }]
// //   }

// //   useEffect(() => {
// //     const keys = Object.keys(projectsMapperData);
// //     const newProjectsObj = {};
// //     keys.forEach((key) => {
// //       newProjectsObj[key] = projectsMapperData[key];
// //     });
// //   }, [projectsMapperData])

// //   useEffect(() => {
// //     fetchProjectsMapperAttributes(companyId);
// //   }, [editMode])

// //   return (
// //     <>
// //       <Paper>
// //         <form onSubmit={(e) => {
// //           e.preventDefault();

// //           setEditMode(false);
// //           postProjectsMapperAttributes(companyId, addProjectsFormik.values);
// //           addProjectsFormik.handleSubmit();
// //         }}>
// //           <Box sx={styles.upperBox}>
// //             <Box>
// //               <Typography sx={styles.updateInfo}>
// //                 Updated { }
// //               </Typography>
// //               <Typography sx={styles.updateInfo}>
// //                 Updated by: { }
// //               </Typography>
// //             </Box>
// //             <>
// //               {editMode ? (
// //                 <Box style={{ display: "flex", gap: "20px" }}>
// //                   <Button
// //                     variant="contained"
// //                     sx={styles.editButton}
// //                     onClick={() => setEditMode(false)}>
// //                     Cancel
// //                   </Button>
// //                   <Button
// //                     variant="contained"
// //                     sx={styles.editButton}
// //                     type="submit"
// //                   >
// //                     Save Changes
// //                   </Button>
// //                 </Box>
// //               ) : (
// //                 <Button
// //                   variant="contained"
// //                   startIcon={<EditIcon sx={styles.editIcon} />}
// //                   sx={styles.editButton}
// //                   onClick={() => setEditMode(true)}
// //                 >Edit</Button>
// //               )}
// //             </>
// //           </Box>

// //           <Container>
// //             {/* <Grid container>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectname"
// //                   label="Project Name"
// //                   required={true}
// //                   type='text'
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectcode"
// //                   label="Project Code"
// //                   required={true}
// //                   type="text"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="accountingyear"
// //                   label="Accounting Year"
// //                   required={true}
// //                   type="text"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projecttype"
// //                   label="Project Type"
// //                   type='text'
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectportfolio"
// //                   label="Project Portfolio"
// //                   type="text"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="description"
// //                   label="Description"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="notes"
// //                   label="Notes"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="startdate"
// //                   label="Start Date"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="enddate"
// //                   label="End Date"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="plannedduration"
// //                   label="Planned Duration"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="actualstartdate"
// //                   label="Actual Start Date"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="actualenddate"
// //                   label="Actual End Date"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="actualduration"
// //                   label="Actual Duration"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectsindustry"
// //                   label="Projects Industry"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="natureofproject"
// //                   label="Nature of Project"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="successcriteria"
// //                   label="Success Criteria"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="techstack"
// //                   label="Tech Stack"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectstatus"
// //                   label="Project Status"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectmanagerid"
// //                   label="Project Manager ID"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="projectmanager"
// //                   label="Project Manager"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="spocname"
// //                   label="SPOC Name"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="spocemail"
// //                   label="SPOC Email"
// //                 />
// //               </Grid>
// //               <Grid item sm="4">
// //                 <InputBox
// //                   disabled={!editMode}
// //                   formik={addProjectsFormik}
// //                   name="technicalcontact"
// //                   label="Technical Contact"
// //                 />
// //               </Grid>
// //             </Grid> */}
// //             <TableContainer sx={styles.tableContainer}>
// //               <Table>
// //                 <MiniTableHeader tableData={tableData} />
// //                 <ProjectsMapperTableBody filledRows={tableData.columns} editMode={editMode} addProjectsFormik={addProjectsFormik} />
// //               </Table>
// //             </TableContainer>
// //           </Container>
// //         </form>
// //       </Paper>
// //     </>
// //   )
// // }

// // export default ProjectsMapper


// import { Box, Button, Container, Paper, Table, TableContainer, Typography, Modal } from '@mui/material';
// import React, { useContext, useEffect, useState } from 'react';
// import MapperContext from '../../context/MapperContext';
// import EditIcon from "@mui/icons-material/Edit";
// import InputBox from '../Common/InputBox';
// import { useFormik } from 'formik';
// import MiniTableHeader from '../Common/MiniTableHeader';
// import ProjectsMapperTableBody from './ProjectsMapperTableBody';

// const styles = {
//   upperBox: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     px: 2,
//     py: 1,
//     borderTop: "1px solid #E4E4E4",
//   },
//   updateInfo: {
//     color: "#9F9F9F",
//     fontSize: "12px",
//   },
//   editButton: {
//     borderRadius: "20px",
//     backgroundColor: "#00A398",
//     color: "white",
//     textTransform: "capitalize",
//     height: "30px",
//     "&:hover": { backgroundColor: "#00A398" },
//   },
//   editIcon: {
//     fontSize: "20px",
//     mr: 1,
//   },
//   tableContainer: {
//     width: "100%",
//     overflowX: "auto",
//     maxHeight: "20rem",
//     overflowY: "auto",
//   },
//   addRowButton: {
//     borderRadius: "20px",
//     backgroundColor: "#00A398",
//     color: "white",
//     textTransform: "capitalize",
//     height: "30px",
//     marginLeft: "10px",
//     "&:hover": { backgroundColor: "#00A398" },
//   },
//   modalBox: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     width: 400,
//     bgcolor: 'background.paper',
//     boxShadow: 24,
//     p: 4,
//   },
// };

// const ProjectsMapper = ({ companyId }) => {
//   const [editMode, setEditMode] = useState(false);
//   const [newRows, setNewRows] = useState([]);
//   const [openModal, setOpenModal] = useState(false);

//   const { projectsMapperData, fetchProjectsMapperAttributes, postProjectsMapperAttributes } = useContext(MapperContext);
//   const addProjectsFormik = useFormik({ initialValues: projectsMapperData });

//   const tableData = {
//     columns: ["Sr.No", "Attributes", "Sheet Columns", "Active"],
//     rows: [{
//       attribute: "projectname",
//       sheetColumn: "Project Name",
//       active: true,
//     }]
//   };

//   useEffect(() => {
//     fetchProjectsMapperAttributes(companyId);
//   }, [editMode]);

//   const handleAddRow = () => {
//     const newRow = { attribute: "", sheetColumn: "", active: false }; // Initialize with default values
//     setNewRows([...newRows, newRow]);
//   };

//   // const handleSaveChanges = () => {
//   //   setOpenModal(false);
//   //   const updatedRows = [...tableData.rows, ...newRows];
//   //   postProjectsMapperAttributes(companyId, { ...addProjectsFormik.values, updatedRows });
//   //   setEditMode(false);
//   //   setNewRows([]);
//   // };

//   const handleSaveChanges = () => {
//     // Open the confirmation modal
//     setOpenModal(true);
//   };

//   const confirmSaveChanges = () => {
//     // Close the modal and save changes
//     setOpenModal(false);
//     const updatedRows = [...tableData.rows, ...newRows];
//     postProjectsMapperAttributes(companyId, { ...addProjectsFormik.values, rows: updatedRows });
//     setEditMode(false);
//     setNewRows([]);
//   };

//   return (
//     <>
//       <Paper>
//         <form onSubmit={(e) => {
//           e.preventDefault();
//           handleSaveChanges();
//           setOpenModal(true);
//         }}>
//           <Box sx={styles.upperBox}>
//             <Box>
//               <Typography sx={styles.updateInfo}>
//                 Updated { }
//               </Typography>
//               <Typography sx={styles.updateInfo}>
//                 Updated by: { }
//               </Typography>
//             </Box>
//             <Box style={{ display: "flex", gap: "10px" }}>
//               {editMode ? (
//                 <>
//                   <Button
//                     variant="contained"
//                     sx={styles.editButton}
//                     onClick={handleAddRow}
//                   >
//                     Add Row
//                   </Button>
//                   <Button
//                     variant="contained"
//                     sx={styles.editButton}
//                     onClick={() => setEditMode(false)}
//                   >
//                     Cancel
//                   </Button>
//                   <Button
//                     variant="contained"
//                     sx={styles.editButton}
//                     type="submit"
//                   >
//                     Save Changes
//                   </Button>
//                 </>
//               ) : (
//                 <Button
//                   variant="contained"
//                   startIcon={<EditIcon sx={styles.editIcon} />}
//                   sx={styles.editButton}
//                   onClick={() => setEditMode(true)}
//                 >Edit</Button>
//               )}
//             </Box>
//           </Box>

//           <Container>
//             <TableContainer sx={styles.tableContainer}>
//               <Table>
//                 <MiniTableHeader tableData={tableData} />
//                 <ProjectsMapperTableBody filledRows={[...tableData.rows, ...newRows]} editMode={editMode} addProjectsFormik={addProjectsFormik} />
//               </Table>
//             </TableContainer>
//           </Container>
//         </form>
//       </Paper>

//       <Modal
//         open={openModal}
//         onClose={() => setOpenModal(false)}
//       >
//         <Box sx={styles.modalBox}>
//           <Typography variant="h6" component="h2">
//             Confirm Changes
//           </Typography>
//           <Typography sx={{ mt: 2 }}>
//             Are you sure you want to save these changes?
//           </Typography>
//           <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
//             <Button
//               variant="contained"
//               sx={styles.editButton}
//               onClick={() => setOpenModal(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               sx={styles.editButton}
//               onClick={confirmSaveChanges}
//             >
//               Confirm
//             </Button>
//           </Box>
//         </Box>
//       </Modal>

//     </>
//   );
// }

// export default ProjectsMapper;

import { Box, Button, Container, Paper, Table, TableContainer, Typography, Modal } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import MapperContext from '../../context/MapperContext';
import EditIcon from "@mui/icons-material/Edit";
import InputBox from '../Common/InputBox';
import { useFormik } from 'formik';
import MiniTableHeader from '../Common/MiniTableHeader';
import ProjectsMapperTableBody from './ProjectsMapperTableBody';

const styles = {
  upperBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    px: 3,
    py: 1,
    borderTop: "1px solid #E4E4E4",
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
  tableContainer: {
    width: "100%",
    overflowX: "auto",
    maxHeight: "20rem",
    overflowY: "auto",
  },
  addRowButton: {
    borderRadius: "20px",
    backgroundColor: "#00A398",
    color: "white",
    textTransform: "capitalize",
    height: "30px",
    marginLeft: "10px",
    "&:hover": { backgroundColor: "#00A398" },
  },
  modalBox: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
  },
};

const ProjectsMapper = ({ companyId, selectedTab }) => {
  const [editMode, setEditMode] = useState(false);
  const [newRows, setNewRows] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const { projectsMapperData, fetchProjectsMapperAttributes, postProjectsMapperAttributes } = useContext(MapperContext);
  const addProjectsFormik = useFormik({ initialValues: projectsMapperData });

  const tableData = {
    columns: ["Sr.No", "Attributes", "Sheet Columns", "Active"],
    rows: [{
      attribute: "projectname",
      sheetColumn: "Project Name",
      active: true,
    }]
  };

  useEffect(() => {
    fetchProjectsMapperAttributes(companyId);
  }, [ companyId, selectedTab ]);

  const handleAddRow = () => {
    const newRow = { attribute: "", sheetColumn: "", active: false };
    setNewRows(prevRows => [...prevRows, newRow]);
  };

  const handleSaveChanges = () => {
    setOpenModal(false);
    const updatedRows = [...tableData.rows, ...newRows];
    postProjectsMapperAttributes(companyId, { ...addProjectsFormik.values, rows: updatedRows });
    setEditMode(false);
    setNewRows([]);
  };

  return (
    <>
      <Paper>
        <form onSubmit={(e) => {
          e.preventDefault();
          setOpenModal(true);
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
            <Box style={{ display: "flex", gap: "10px" }}>
              {editMode ? (
                <>
                  <Button
                    variant="contained"
                    sx={styles.editButton}
                    onClick={handleAddRow}
                  >
                    Add Row
                  </Button>
                  <Button
                    variant="contained"
                    sx={styles.editButton}
                    onClick={() => setEditMode(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    sx={styles.editButton}
                    type="submit"
                  >
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button
                  variant="contained"
                  startIcon={<EditIcon sx={styles.editIcon} />}
                  sx={styles.editButton}
                  onClick={() => setEditMode(true)}
                >Edit</Button>
              )}
            </Box>
          </Box>

          <Container>
            <TableContainer sx={styles.tableContainer}>
              <Table>
                <MiniTableHeader tableData={tableData} />
                {/* {console.log("projects mapper data in ProjectsMapper.jsx :", projectsMapperData)} */}
                <ProjectsMapperTableBody filledRows={[...tableData.rows, ...newRows]} editMode={editMode} addProjectsFormik={addProjectsFormik} projectsMapperData={projectsMapperData} />
              </Table>
            </TableContainer>
          </Container>
        </form>
      </Paper>

      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
      >
        <Box sx={styles.modalBox}>
          <Typography variant="h6" component="h2">
            Confirm Changes
          </Typography>
          <Typography sx={{ mt: 2 }}>
            Are you sure you want to save these changes?
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              variant="contained"
              sx={styles.editButton}
              onClick={() => setOpenModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={styles.editButton}
              onClick={handleSaveChanges}
            >
              Confirm
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
}

export default ProjectsMapper;

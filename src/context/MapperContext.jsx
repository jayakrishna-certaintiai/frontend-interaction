import React, { createContext, useState } from 'react'
import { BaseURL } from '../constants/Baseurl';
import axios from 'axios';
import { Authorization_header } from '../utils/helper/Constant';

export const MapperContext = createContext();

export const MapperProvider = ( {children} ) => {
    const [projectsMapperData, setProjectsMapperData] = useState({projectname: "project name",
        projectcode: "project code",
        projectmanagerid: "project manager id",
        projecttype: "project type",
        projectportfolio: "project portfolio",
        description: "description",
        notes: "notes",
        accountingyear: "accounting year",
        startdate: "start date",
        enddate: "end date",
        plannedduration: "planned duration",
        actualstartdate: "actual start date",
        actualenddate: "actual end date",
        actualduration: "actual duration",
        projectsindustry: "projects industry",
        natureofproject: "nature of project",
        successcriteria: "success criteria",
        techstack: "tech stack",
        projectstatus: "project status",
        projectmanager: "project manager",
        spocname: "spoc name",
        spocemail: "spoc email",
        technicalcontact: "technical contact",}
        
    )

    // Fetch Projects Mapper Attribues API 
    const fetchProjectsMapperAttributes = async (companyId) => {
        try {
        const api = `${BaseURL}/api/v1/projects/${companyId}/get-project-mapper`
        const response = await axios.get(api, Authorization_header());
        console.warn("get warning of response", response);
        setProjectsMapperData(response?.data?.data)
        } catch (error) {
            console.error(error);
        }
    } 

    // Post Projects MApper Attributes API
    const postProjectsMapperAttributes = async (companyId, values) => {
        const api = `${BaseURL}/api/v1/projects/${companyId}/project-mapper`
        try {
            const response = await axios.post(api,values, Authorization_header());
            console.warn("post warning of response :",response);
        } catch (error) {
            console.error(error);
        }
    }

    const setNewProjectsMapperAttribues = (values) => {
        const newProjectMapper = {};
        for (let key in projectsMapperData) {
            newProjectMapper[key] = values[key];
        }

        setProjectsMapperData(newProjectMapper);
    }

    const contextValues = {fetchProjectsMapperAttributes, postProjectsMapperAttributes, setNewProjectsMapperAttribues, projectsMapperData: projectsMapperData};

    return (
        <MapperContext.Provider value={contextValues}> { children } </MapperContext.Provider>
    )
}

export default MapperContext
import React, { createContext, useState } from 'react'
import { BaseURL } from '../constants/Baseurl';
import axios from 'axios';
import { Authorization_header } from '../utils/helper/Constant';

export const WagesContext = createContext();

export const WagesProvider = ({ children }) => {
    const [employeesMapperData, setEmployeesMapperData] = useState({
        employeeid: "Employee ID",
        employeetitle: "Employee Title",
        employementtype: "Employement Type",
        firstname: "First Name",
        middlename: "Middle Name",
        lastname: "Last Name",
        email: "Email",
        phone: "Phone",
        projectcode: "Project Code",
        projectrole: "Project Role",
        startdate: "Start Date",
        enddate: "End Date",
        address: "Address",
        language: "Language",
        status: "Status",
        statusdate: "Status Date",
        city: "City",
        state: "State",
        zipcode: "Zipcode",
        description: "Description"
    }

    )
    // Fetch Employees Mapper Attribues API 
    const fetchEmployeesMapperAttributes = async (companyId) => {
        try {
            const api = `${BaseURL}/api/v1/contacts/${companyId}/get-employee-mapper`
            const response = await axios.get(api, Authorization_header());
            console.warn("get warning of response", response);
            setEmployeesMapperData(response?.data?.data)
        } catch (error) {
            console.error(error);
        }
    }

    // Post Employees MApper Attributes API
    const postEmployeesMapperAttributes = async (companyId, values) => {
        const api = `${BaseURL}/api/v1/contacts/${companyId}/employee-mapper`
        try {
            const response = await axios.post(api, values, Authorization_header());
            console.warn("post warning of response :", response);
        } catch (error) {
            console.error(error);
        }
    }

    const setNewEmployeesMapperAttribues = (values) => {
        const newProjectMapper = {};
        for (let key in employeesMapperData) {
            newProjectMapper[key] = values[key];
        }

        setEmployeesMapperData(newProjectMapper);
    }

    const contextValues2 = { fetchEmployeesMapperAttributes, postEmployeesMapperAttributes, setNewEmployeesMapperAttribues, employeesMapperData: employeesMapperData };


    return (
        <WagesContext.Provider value={contextValues2}> {children} </WagesContext.Provider>

    )
}

export default WagesContext
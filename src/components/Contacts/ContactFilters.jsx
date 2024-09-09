import { Box } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { ContactContext } from "../../context/ContactContext";
import { FilterListContext } from "../../context/FiltersListContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import TitleSelector from "../FilterComponents/TitleSelector";
import { titles } from "../../constants/Titles";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import { Authorization_header } from "../../utils/helper/Constant";

function ContactFilters() {
  const {
    contactFilterState,
    setContactFilterState,
    clearContactFilterCounter
  } = useContext(ContactContext);
  const { clientList } = useContext(FilterListContext);
  const [company, setCompany] = useState(contactFilterState.company);
  const [title, setTitle] = useState(contactFilterState.titleName);
  const [employeeTitles, setEmployeeTitle] = useState(contactFilterState.employeeTitles);
  const [employeeTitleList, setEmployeetitleList] = useState([]);

  useEffect(() => {
    setContactFilterState({
      ...contactFilterState,
      companyId: [
        clientList?.find((client) => client?.companyName === company)
          ?.companyId,
      ],
      employeeId: employeeTitleList?.find((emp) => emp?.employeeTitleName == employeeTitles)
        ?.employeeId,
      company: company,
      employeeTitles: employeeTitles,
    });
  }, [company, employeeTitles]);

  // useEffect(() => {
  //   setContactFilterState({
  //     ...contactFilterState,
  //     employeeTitles,
  //     employeeId: [
  //       employeeTitleList?.find((emp) => emp?.employeeTitleName === employeeTitles)?.employeeId
  //         ?.companyId,
  //     ],
  //     company: company,
  //   });
  // }, [company, employeeTitles]);

  useEffect(() => {
    setContactFilterState({
      ...contactFilterState,
      employeeTitles: "",
    });
  }, [title]);

  // const fetchEmployeeTitleList = async () => {
  //   let url;
  //   if (contactFilterState.companyId) {
  //     url = `${BaseURL}/api/v1/contact/${localStorage.getItem("userid")}/get-contacts-roles?companyIds=${JSON.stringify(
  //       contactFilterState.companyId
  //     )}`;
  //   } else {
  //     url = `${BaseURL}/api/v1/contact/${localStorage.getItem("userid")}/get-contacts-roles`;
  //   }

  //   try {
  //     const response = await axios.get(url, Authorization_header());
  //     setEmployeetitleList(response?.data?.data);

  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  const fetchData = async () => {
    try {
      if (contactFilterState?.companyId) {
        const response3 = await axios.get(
          `${BaseURL}/api/v1/contacts/${localStorage.getItem("userid")}/get-contacts-roles`, Authorization_header()
        );
        setEmployeetitleList(response3.data.data);
      } else {
        console.error("companyId not available in data object");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [contactFilterState?.companyId]);

  // useEffect(() => {
  //   fetchEmployeeTitleList();
  // }, [contactFilterState.companyId]);


  useEffect(() => {
    setCompany("");
    setEmployeeTitle("");
  }, [clearContactFilterCounter]);

  return (
    <Box>
      <CompanySelector
        clients={clientList}
        company={company}
        setCompany={setCompany}
      />
      {/* <TitleSelector titles={titles} title={title} setTitle={setTitle} /> */}
      <TitleSelector
        employeeTitles={employeeTitles}
        employeeTitleList={employeeTitleList}
        setEmployeeTitle={setEmployeeTitle}
      />
    </Box>
  );
}

export default ContactFilters;

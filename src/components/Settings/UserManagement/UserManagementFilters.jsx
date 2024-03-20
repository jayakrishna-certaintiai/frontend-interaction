import { Box } from "@mui/material";
import React, { useContext, useState } from "react";
import CompanySelector from "../../FilterComponents/CompanySelector";
import TitleSelector from "../../FilterComponents/TitleSelector";
import { FilterListContext } from "../../../context/FiltersListContext";
import UserRoleSelector from "../../FilterComponents/UserRoleSelector";
import StatusSelector from "../../FilterComponents/StatusSelector";
import SigninActivitySelector from "../../FilterComponents/SigninActivitySelector";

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

const statuses = ["Active", "Pending", "Inactive"];

const signinActivities = ["Signed In", "Signed Out"];

function UserManagementFilters() {
  const { clientList, userRolesList } = useContext(FilterListContext);
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [signin, setSignin] = useState("");

  //   useEffect(() => {
  //     setContactFilterState({
  //       ...contactFilterState,
  //       companyId: [
  //         clientList?.find((client) => client?.companyName === company)
  //           ?.companyId,
  //       ],
  //       company: company,
  //     });
  //   }, [company]);

  //   useEffect(() => {
  //     setContactFilterState({
  //       ...contactFilterState,
  //       title: [title],
  //       titleName: title,
  //     });
  //   }, [title]);

  // useEffect(() => {
  //   setCompany("");
  //   setTitle("");
  // }, [clearContactFilterCounter]);

  return (
    <Box>
      <CompanySelector
        clients={clientList}
        company={company}
        setCompany={setCompany}
      />
      <TitleSelector titles={titles} title={title} setTitle={setTitle} />
      <UserRoleSelector
        userRolesList={userRolesList}
        role={role}
        setRole={setRole}
      />
      <StatusSelector
        statuses={statuses}
        status={status}
        setStatus={setStatus}
        placeholder="Select Status"
        heading="Status"
      />
      <SigninActivitySelector
        signinActivities={signinActivities}
        signin={signin}
        setSignin={setSignin}
      />
    </Box>
  );
}

export default UserManagementFilters;

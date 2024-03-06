import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import Companies from "./pages/company/Companies";
import CompanyInfo from "./pages/company/CompanyInfo";
import Projects from "./pages/projects/Projects";
import ProjectsInfo from "./pages/projects/ProjectsInfo";
import Timesheets from "./pages/timesheets/Timesheets";
import Contacts from "./pages/contacts/Contacts";
import TimesheetDetails from "./pages/timesheets/TimesheetDetails";
import ContactDetails from "./pages/contacts/ContactDetails";
import ComingSoon from "./pages/filler/ComingSoon";
import PageNotFound from "./pages/filler/PageNotFound";
import Reconciliations from "./pages/reconciliations/Reconciliations";
import ReconciliationDetails from "./pages/reconciliations/ReconciliationDetails";
import Wrapper from "./components/Common/Wrapper";
import Activity from "./pages/activity/Activity";
import ActivityInfo from "./pages/activity/ActivityInfo";
import { useContext, useEffect } from "react";
import { AuthContext } from "./context/AuthProvider";
import LoginLayout from "./components/Routes/LoginLayout";
import Alerts from "./pages/alerts/Alerts";
import Portfolios from "./pages/portfolios/Portfolios";
import Documents from "./pages/documents/Documents";
import Settings from "./pages/settings/Settings";
import { FilterListContext } from "./context/FiltersListContext";
// const MonthlyTarget = lazy(() => import("./components/MonthlyTarget"));

function App() {
  const { authState, setAuthState } = useContext(AuthContext);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("role"));
    setAuthState({
      ...authState,
      isLoggedIn: data?.isLoggedIn,
      userInfo: data?.userInfo,
      tokens: data?.tokens,
      rolesInfo: data?.rolesInfo,
    });
  }, []);
  const { parentFunction } = useContext(FilterListContext);

  useEffect(() => {
    parentFunction();
  }, []);
  return (
    <Routes>
      <Route path="/login" element={<LoginLayout />}>
        <Route index element={<Login />} />
      </Route>
      <Route path="/" element={<Wrapper />}>
        <Route index element={<Home />}></Route>
        <Route path="portfolios" element={<Portfolios />} />
        <Route path="settings" element={<Settings />} />
        <Route path="workflows" element={<ComingSoon />} />
        <Route path="reports" element={<ComingSoon />} />
        <Route path="clients" element={<Companies />} />
        <Route path="clients/info" element={<CompanyInfo />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/info" element={<ProjectsInfo />} />
        <Route path="timesheets" element={<Timesheets />} />
        <Route path="timesheets/details" element={<TimesheetDetails />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="contacts/info" element={<ContactDetails />} />
        <Route path="workbench" element={<Reconciliations />} />
        <Route path="workbench/details" element={<ReconciliationDetails />} />
        <Route path="activity" element={<Activity />} />
        <Route path="activity/info" element={<ActivityInfo />} />
        <Route path="news" element={<ComingSoon />} />
        <Route path="documents" element={<Documents />} />
        <Route path="users" element={<ComingSoon />} />
        <Route path="alerts" element={<Alerts />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;

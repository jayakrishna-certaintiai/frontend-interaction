import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import Companies from './pages/company/Companies';
import CompanyInfo from "./pages/company/CompanyInfo";
import Projects from "./pages/projects/Projects";
import ProjectsInfo from "./pages/projects/ProjectsInfo";
import Timesheets from "./pages/timesheets/Timesheets";
import Contacts from "./pages/contacts/Contacts";
import TimesheetDetails from "./pages/timesheets/TimesheetDetails";
import { NotificationProvider } from "./context/NotificationContext";
import ContactDetails from "./pages/contacts/ContactDetails";
import ComingSoon from "./pages/filler/ComingSoon";
import PageNotFound from "./pages/filler/PageNotFound";
import Reconciliations from "./pages/reconciliations/Reconciliations";
// const MonthlyTarget = lazy(() => import("./components/MonthlyTarget"));

function App() {
  return (
    <NotificationProvider>
      <Routes>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/" element={<Home />}></Route>
        <Route path="/companies" element={<Companies />}></Route>
        <Route path="/companies/info" element={<CompanyInfo />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/info" element={<ProjectsInfo />} />
        <Route path="/timesheets" element={<Timesheets />} />
        <Route path="/timesheets/details" element={<TimesheetDetails />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/contacts/info" element={<ContactDetails />} />
        <Route path="/portfolios" element={<ComingSoon />} />
        <Route path="/workflows" element={<ComingSoon />} />
        <Route path="/activity" element={<ComingSoon />} />
        <Route path="/reports" element={<ComingSoon />} />
        <Route path="/reconciliations" element={<Reconciliations />} />
        <Route path="/news" element={<ComingSoon />} />
        <Route path="/documents" element={<ComingSoon />} />
        <Route path="/users" element={<ComingSoon />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
    </NotificationProvider>
  );
}

export default App;

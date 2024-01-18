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
import ContactDetails from "./pages/contacts/ContactDetails";
import ComingSoon from "./pages/filler/ComingSoon";
import PageNotFound from "./pages/filler/PageNotFound";
import Reconciliations from "./pages/reconciliations/Reconciliations";
import ProtectedRoute from "./utils/protectedRoute/ProtectedRoute";
// const MonthlyTarget = lazy(() => import("./components/MonthlyTarget"));

function App() {
  return (
      <Routes>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>}></Route>
        <Route path="/companies" element={<ProtectedRoute><Companies /></ProtectedRoute>}></Route>
        <Route path="/companies/info" element={<ProtectedRoute><CompanyInfo /></ProtectedRoute>} />
        <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
        <Route path="/projects/info" element={<ProtectedRoute><ProjectsInfo /></ProtectedRoute>} />
        <Route path="/timesheets" element={<ProtectedRoute><Timesheets /></ProtectedRoute>} />
        <Route path="/timesheets/details" element={<ProtectedRoute><TimesheetDetails /></ProtectedRoute>} />
        <Route path="/contacts" element={<ProtectedRoute><Contacts /></ProtectedRoute>} />
        <Route path="/contacts/info" element={<ProtectedRoute><ContactDetails /></ProtectedRoute>} />
        <Route path="/portfolios" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/workflows" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/activity" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/reconciliations" element={<ProtectedRoute><Reconciliations /></ProtectedRoute>} />
        <Route path="/news" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/documents" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
  );
}

export default App;

import { useContext, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Wrapper from "./components/Common/Wrapper";
import LoginLayout from "./components/Routes/LoginLayout";
import { useAuthContext } from "./context/AuthProvider";
import { FilterListContext } from "./context/FiltersListContext";
import { NotificationContext } from "./context/NotificationContext";
import Activity from "./pages/activity/Activity";
import ActivityInfo from "./pages/activity/ActivityInfo";
import Alerts from "./pages/alerts/Alerts";
import Companies from "./pages/company/Companies";
import CompanyInfo from "./pages/company/CompanyInfo";
import ContactDetails from "./pages/contacts/ContactDetails";
import Contacts from "./pages/contacts/Contacts";
import Documents from "./pages/documents/Documents";
import ComingSoon from "./pages/filler/ComingSoon";
import PageNotFound from "./pages/filler/PageNotFound";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Portfolios from "./pages/portfolios/Portfolios";
import ProfileSettings from "./pages/profileSettings/ProfileSettings";
import Projects from "./pages/projects/Projects";
import ProjectsInfo from "./pages/projects/ProjectsInfo";
import ReconciliationDetails from "./pages/reconciliations/ReconciliationDetails";
import Reconciliations from "./pages/reconciliations/Reconciliations";
import Settings from "./pages/settings/Settings";
import TimesheetDetails from "./pages/timesheets/TimesheetDetails";
import Timesheets from "./pages/timesheets/Timesheets";
import { useHasAccessToFeature } from "./utils/helper/HasAccessToFeature";
import Cases from "./pages/cases/Cases";
import CaseDetails from "./pages/cases/CasesDetails";
import Survey from "./pages/survey/Survey";
import Interaction from "./pages/interaction/Interaction";

function App() {
  const { authState, setAuthState } = useAuthContext();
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
  // const { parentFunction } = useContext(FilterListContext);
  // const { fetchAlertData } = useContext(NotificationContext);
  // useEffect(() => {
  //   parentFunction();
  //   fetchAlertData();
  // }, []);

  const userAccess = useHasAccessToFeature("F001", "P000000003");
  const roleAccess = useHasAccessToFeature("F002", "P000000003");

  const routeConfigs = [
    {
      path: "portfolios",
      element: <Portfolios />,
      isAuth: useHasAccessToFeature("F032", "P000000003"),
    },
    {
      path: "clients",
      element: <Companies />,
      isAuth: useHasAccessToFeature("F005", "P000000003"),
    },
    {
      path: "clients/info",
      element: <CompanyInfo />,
      isAuth: true,
    },
    {
      path: "projects",
      element: <Projects />,
      isAuth: useHasAccessToFeature("F013", "P000000003"),
    },
    {
      path: "projects/info",
      element: <ProjectsInfo />,
      isAuth: true,
    },
    {
      path: "timesheets",
      element: <Timesheets />,
      isAuth: useHasAccessToFeature("F018", "P000000003"),
    },
    {
      path: "timesheets/details",
      element: <TimesheetDetails />,
      isAuth: true,
    },
    {
      path: "cases",
      element: <Cases />,
      isAuth: useHasAccessToFeature("F018", "P000000003"),
    },
    {
      path: "cases/details",
      element: <CaseDetails />,
      isAuth: true,
    },
    {
      path: "contacts",
      element: <Contacts />,
      isAuth: useHasAccessToFeature("F033", "P000000003"),
    },
    {
      path: "contacts/info",
      element: <ContactDetails />,
      isAuth: true,
    },
    // {
    //   path: "workbench",
    //   element: <Reconciliations />,
    //   isAuth: useHasAccessToFeature("F030", "P000000003"),
    // },
    // {
    //   path: "workbench/details",
    //   element: <ReconciliationDetails />,
    //   isAuth: true,
    // },
    // {
    //   path: "activity",
    //   element: <Activity />,
    //   isAuth: useHasAccessToFeature("F023", "P000000003"),
    // },
    // { path: "activity/info", element: <ActivityInfo />, isAuth: true },
    {
      path: "documents",
      element: <Documents />,
      isAuth: useHasAccessToFeature("F029", "P000000003"),
    },
    { path: "news", element: <ComingSoon />, isAuth: false },
    { path: "profile-settings", element: <ProfileSettings />, isAuth: true },
    {
      path: "settings",
      element: <Settings />,
      isAuth: userAccess || roleAccess,
    },
    { path: "workflows", element: <ComingSoon />, isAuth: false },
    { path: "reports", element: <ComingSoon />, isAuth: false },
    { path: "users", element: <ComingSoon />, isAuth: true },
    {
      path: "alerts",
      element: <Alerts />,
      isAuth: useHasAccessToFeature("F041", "P000000003"),
    },
  ];

  return (
    <Routes>
      <Route path="/login" element={<LoginLayout />}>
        <Route index element={<Login page={"signIn"} />} />
        <Route path="forgot-password" element={<Login page={"forgotPass"} />} />
      </Route>
      <Route path="/" element={<Wrapper />}>
        <Route index element={<Home />}></Route>
        {routeConfigs.map(({ path, element, isAuth }) => {
          if (isAuth) {
            return <Route key={path} path={path} element={element} />;
          }
          return null;
        })}
      </Route>
      <Route path="*" element={<PageNotFound />} />
      <Route path="/survey" element={<Survey />} />
      <Route path="/interaction" element={<Interaction />} />
    </Routes>
  );
}

export default App;

import { createContext, useState } from "react";
import usePinnedData from "../components/CustomHooks/usePinnedData";
import { useAuthContext } from "./AuthProvider";
import axios from "axios";
import { Authorization_header } from "../utils/helper/Constant";

export const ProjectTeamContext = createContext();

export const ProjectTeamProvider = ({ children }) => {
    const { pinnedObject } = usePinnedData();
    const [teamMembers, setTeamMembers] = useState([]);
    const [projectTeamFilterState, setProjectTeamFilterState] = useState({
        contactId: [],
        companyId: [],
        contactName: [], // Only one instance of contactName
        company: [],
        projectCode: [],
        projectName: [],
        totalExpense: [0, null],
        rndExpense: [0, null],
        rndPotential: [0, null],
        totalHours: [0, null],
        employementType: [],
        hourlyRate: [0, null]
    });

    const [clearFilterTrigger, setClearFilterTrigger] = useState(false);
    const [isFilterApplied, setIsFilterApplied] = useState(false);
    const [sortParams, setSortParams] = useState({ sortField: null, sortOrder: null });
    const [currentState, setCurrentState] = useState(
        pinnedObject?.PROJ === "RV" ? "Recently Viewed" : "All Project Team Members"
    );
    const [loading, setLoading] = useState(false);
    const { logout } = useAuthContext();

    function getAccessToken() {
        const tokens = localStorage.getItem("tokens");
        const token_obj = JSON.parse(tokens);
        return token_obj?.accessToken || "";
    }

    function getProjectTeamSortParams({sortField, sortOrder}) {
        setSortParams({sortField: sortField, sortOrder: sortOrder});
    }

    const getProjectsTeamMembers = async () => {
        try {
            setLoading(true);
            const queryParams = new URLSearchParams();
            const queryString = queryParams.toString();
            const url = `YOUR_API_ENDPOINT?${queryString}`;
            const response = await axios.get(url, Authorization_header());
            setTeamMembers(response?.data?.data?.list);
        } catch (error) {
            console.error(error);
            if (error.response?.status === 401) {
                logout(); // Optionally handle unauthorized access by logging out
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProjectTeamContext.Provider
            value={{
                teamMembers,
                getProjectsTeamMembers,
                currentState,
                setCurrentState,
                loading,
                getProjectTeamSortParams
            }}
        >
            {children}
        </ProjectTeamContext.Provider>
    );
};

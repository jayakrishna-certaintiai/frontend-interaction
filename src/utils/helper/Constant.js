import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthProvider";

const tokens = localStorage.getItem('tokens');
const token_obj = JSON.parse(tokens);
// const Authorization_header() = {headers: { Authorization: `Bearer ${token_obj.accessToken}`}};

function Authorization_header(){
    const tokens = localStorage.getItem('tokens');
    const token_obj = JSON.parse(tokens);
    console.log(token_obj);
    return (
        { headers: { Authorization: `Bearer ${token_obj.accessToken}` } }
    )
}

const Check_Authorised = (message) => {
    const logout = useAuthContext();
    if (message === "session timed out") {
        logout();
    }
}

export { Authorization_header,token_obj, Check_Authorised};

// function Authorization_header() {
//     const tokens = localStorage.getItem('tokens');
    
//     // Check if tokens exist
//     if (!tokens) {
//         console.error("No tokens found in localStorage");
//         return {};
//     }

//     try {
//         const token_obj = JSON.parse(tokens);
        
//         // Check if the token object and accessToken are valid
//         if (token_obj && token_obj.accessToken) {
//             return { headers: { Authorization: `Bearer ${token_obj.accessToken}` } };
//         } else {
//             console.error("Invalid token structure or missing accessToken");
//             return {};
//         }
//     } catch (error) {
//         console.error("Error parsing tokens from localStorage", error);
//         return {};
//     }
// }

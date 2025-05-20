import { useAuthContext } from "../../context/AuthProvider";

const token_obj = (() => {
  try {
    const tokens = localStorage.getItem("tokens");
    return tokens ? JSON.parse(tokens) : {};
  } catch (e) {
    console.error("Failed to parse token object:", e);
    return {};
  }
})();

function Authorization_header() {
  const accessToken = token_obj?.accessToken;

  return {
    headers: {
      Authorization: `Bearer ${accessToken ?? ""}`, // Fallback to empty string
    },
  };
}

/**
 * Returns raw Authorization pair (for fetch or manual headers).
 */
function Authorization_header2() {
  const accessToken = token_obj?.accessToken;
  return {
    Authorization: `Bearer ${accessToken ?? ""}`,
  };
}

/**
 * Checks for session timeout and logs out the user.
 */
const Check_Authorised = (message) => {
  const logout = useAuthContext();
  if (message === "session timed out") {
    logout();
  }
};

export { token_obj, Authorization_header, Authorization_header2, Check_Authorised };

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

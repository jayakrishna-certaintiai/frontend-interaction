import {
  Search as SearchIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { InputAdornment, InputBase, Link } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import CertaintiIcon from "../../assets/login-certainti.png";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { CompanyLogo } from "../../constants/Baseurl";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  padding: "0px 24px",
  borderBottom: "1px solid rgba(159, 159, 159, 0.2)",
  backgroundColor: "white",
};
const divStyle = { textAlign: "center" };
const searchIconStyle = {
  color: "#9F9F9F",
  ml: "3px",
  mr: "-3px",
  width: "20px",
  height: "20px",
};
const inputStyle = {
  borderRadius: "20px",
  width: "60%",
  height: "36px",
  border: "1px solid #9F9F9F",
};
const iconStyle = {
  "&:hover": { color: "#FD5707" },
  cursor: "pointer",
  color: "#404040",
};

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSettingsClick = () => {
    navigate("/settings");
  };

  const isOnSettingsPage = location.pathname === "/settings";

  const userAccess = useHasAccessToFeature("F001", "P000000003");
  const roleAccess = useHasAccessToFeature("F002", "P000000003");

  // Calculate logo dimensions dynamically based on shape
  let logoWidth, logoHeight;
  const companyLogoShape = "rectangle";
  switch (companyLogoShape) {
    case "square":
      logoWidth = logoHeight = 60;
      break;
    case "circular":
    case "triangular":
      logoWidth = logoHeight = 60;
      break;
    case "rectangle":
    default:
      logoWidth = 110;
      logoHeight = 42;
      break;
  }

  return (
    <>
      <div style={containerStyle}>
        <div
          style={{
            ...divStyle,
            flex: 1.5,
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-end",
          }}
        >
          <img
            src={CertaintiIcon}
            alt="header"
            style={{ marginLeft: "-0.5rem", marginBottom: "0.3rem" }}
            // width="300rem"
            // height="64rem"
            width="200rem"
            height="45rem"
          />
        </div>
        <div
          style={{
            ...divStyle,
            flex: 2.5,
            marginBottom: "0.8rem",
            marginRight: "15%",
            marginTop: "0.8rem",
          }}
        >
          <InputBase
            type="text"
            placeholder="Search..."
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon sx={searchIconStyle} />
              </InputAdornment>
            }
            sx={inputStyle}
          />
        </div>
        {userAccess || roleAccess ? (
          <Link
            to={isOnSettingsPage ? "#" : "/settings"}
            style={{ textDecoration: "none" }}
          >
            <SettingsIcon
              sx={{
                ...iconStyle,
                color: isOnSettingsPage ? "#00A398" : "#404040",
                marginBottom: "0.5rem",
                marginTop: "0.8rem",
                marginRight: "10px",
              }}
              onClick={handleSettingsClick}
            />
            <img
              src={CompanyLogo}
              alt="header"
              width={logoWidth}
              height={logoHeight}
              marginTop="0.8rem"
              marginBottom="0.8rem"
            />
          </Link>
        ) : null}
      </div>
      {/* </div> */}
    </>
  );
}

export default Header;

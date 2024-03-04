import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  FormControl,
  IconButton,
  InputAdornment,
  InputBase,
} from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { BaseURL } from "../../constants/Baseurl";
import { AuthContext } from "../../context/AuthProvider";

const validationSchema = yup.object({
  Email: yup.string("Enter your email").required("Email is required"),
  Password: yup
    .string("Enter your password")
    .matches(
      /^.*(?=.{8,})((?=.*[!@#$%^&*()\-_=+{};:,<.>]){1})(?=.*\d)((?=.*[a-z]){1})((?=.*[A-Z]){1}).*$/,
      "Password must contain at least 8 characters, one uppercase, one number and one special case character"
    )
    .required("Password is required"),
});

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: "25px",
    fontWeight: 500,
    color: "#404040",
  },
  error: {
    color: "red",
  },
  formBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "20px",
  },
  forgotPassword: {
    textDecoration: "underline",
    fontSize: "13px",
    fontWeight: 500,
    color: "#00A398",
    cursor: "pointer",
  },
  signInButton: {
    color: "white",
    backgroundColor: "#00A398",
    borderRadius: "20px",
    height: "30px",
    width: "70px",
    border: "none",
    cursor: "pointer",
  },
};

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(null);
  const { login, setAuthState } = useContext(AuthContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      Email: "",
      Password: "",
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleFormSubmit(values);
    },
  });

  const handleFormSubmit = async (values) => {
    try {
      // const response = await axios.post(`${BaseURL}/api/v1/auth/login`, {
      //   email: values.Email,
      //   password: values.Password,
      // });

      const response = {
        success: true,
        message: "Login successfull",
        data: {
          tokens: {
            accessToken:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjI3NWYzN2ZlYzExNDExZWViZjE4MDI0MmFjMTEwMDAyIiwiaWF0IjoxNzA5NTQ2OTY2LCJleHAiOjE3MDk2MzMzNjZ9.KMaTqlfQ55X13l6fSp_FddJcuPlQxUeNvz2TgvPILGk",
            refreshToken:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjI3NWYzN2ZlYzExNDExZWViZjE4MDI0MmFjMTEwMDAyIiwiaWF0IjoxNzA5NTQ2OTY2LCJleHAiOjE3NDExMDQ1NjZ9.mxyAH64n8mjDzzYuS2dHwYHR9dp05PdkLxleMiAUTgw",
          },
          userInfo: {
            userId: "275f37fec11411eebf180242ac110002",
            companyId: "CM0001",
            sourceUserId: "275f37fec11411eebf180242ac110002",
            UserType: "user",
            firstName: "Certinity",
            middleName: ".",
            lastName: "AI",
            email: "consultant@certainti.ai",
            phone: "1111",
            userBaseRegion: "India",
            userPreferedLanguage: "English",
            userTimezone: "IST",
            lastLogin: "2024-11-01T00:00:00.000Z",
            createdBy: "Raunak",
            modifiedBy: "Raunak",
          },
          rolesInfo: [
            {
              role: "Consultant",
              roleId: "9b8549cc48f64a4482d6e58e4447dcb3",
              companyId: "584f227ada8d401c9d180c3adbebcab8",
              companyName: "Microsoft",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "679e1b45a8004bfeba8855151d71e79b",
              companyId: "e089b001827a47ca8d2ebb80c5b328af",
              companyName: "Algo8",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "0840ce368cbe489d8569d6412985b195",
              companyId: "1fbcdbc4d53c4115a3cfa66be175bf68",
              companyName: "TechNew",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "3dec6605988449e9b6805043c302bf6f",
              companyId: "CM0003",
              companyName: "Infinity Solutions - United States of America",
              description: "c",
              status: "active",
              statusDate: "2024-02-03T00:00:00.000Z",
            },
            {
              role: "Consultant",
              roleId: "026237e8465c42abb7ae33ab1688d3af",
              companyId: "b671d4aa59a0410f84d953a36eb8c8c0",
              companyName: "BJP",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "26e400790182496ca2a587b5b6f0b3f5",
              companyId: "CM0001",
              companyName: "Infinity Solutions - Canada",
              description: "c",
              status: "active",
              statusDate: "2024-02-02T00:00:00.000Z",
            },
            {
              role: "Consultant",
              roleId: "0cf0a6ffcc0e4b178f3ce42851b17349",
              companyId: "dd348414bf4d469cab1fdbeb1bc2daa5",
              companyName: "Vishal Solutions",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "0e4caf3b43cc458f92f770a058e3fafd",
              companyId: "cc3ce0d418e3402195745b4cd4335915",
              companyName: "Levi Ackerman",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "1cfd242c3cb549a5ab595efe4c3fe66c",
              companyId: "4cc9907ad2ad4ee38dbefb7835738900",
              companyName: "Google",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "f8aa5a95dfc24d449ba48dc2ae110e92",
              companyId: "3fa745df53574358bc6c073e6d9bc7e3",
              companyName: "Testfinal29 Inc.",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "2c7c0f4759674aef9f443d12bc3c351d",
              companyId: "c0fbd42bc50f4df094d970e52a04f348",
              companyName: "E2E Test",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "327c053037a6467c88df2dab6c8c582d",
              companyId: "CM0004",
              companyName: "Raunak LLC.",
              description: "Defualt role set to consultant.",
              status: null,
              statusDate: null,
            },
            {
              role: "Consultant",
              roleId: "c6e418f7c16d11eebf180292ac150003",
              companyId: "CM0002",
              companyName: "Infinity Solutions - United Kingdom",
              description: "c",
              status: "active",
              statusDate: "2024-02-03T00:00:00.000Z",
            },
          ],
        },
      };

      const { rolesInfo, userInfo, tokens } = response.data;
      login();
      localStorage.setItem("userid", userInfo?.userId);
      localStorage.setItem("tokens", JSON.stringify(tokens));
      localStorage.setItem(
        "role",
        JSON.stringify({
          isLoggedIn: true,
          userInfo,
          tokens,
          rolesInfo,
        })
      );
      setAuthState({
        isLoggedIn: true,
        userInfo,
        tokens,
        rolesInfo,
      });
      navigate("/");
    } catch (error) {
      console.error(
        "Login error",
        error.response?.data || "Something went wrong"
      );
      setLoginError("Invalid username or password");
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    setPassword(formik.values.Password);
  }, [formik.values.Password]);

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    formik.setFieldValue("Password", e.target.value);
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>Sign In</div>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <div className="label">Email Address</div>
          <FormControl fullWidth>
            <InputBase
              fullWidth
              type="text"
              className="input-border"
              placeholder="enter email address"
              name="Email"
              value={formik.values.Email}
              onChange={formik.handleChange}
              variant="standard"
            />
            {formik.touched.Email && Boolean(formik.errors.Email) ? (
              <p style={{ color: "red" }}>
                {formik.touched.Email && formik.errors.Email}
              </p>
            ) : null}
          </FormControl>
        </div>
        <div className="form-group">
          <div className="label">Password</div>
          <FormControl fullWidth>
            <InputBase
              fullWidth
              type={showPassword ? "text" : "password"}
              placeholder="enter password"
              name="Password"
              className="input-border"
              value={password}
              onChange={handlePasswordChange}
              variant="standard"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              key={showPassword ? "visible" : "hidden"}
            />
            {formik.touched.Password && Boolean(formik.errors.Password) ? (
              <p style={styles.error}>
                {formik.touched.Password && formik.errors.Password}
              </p>
            ) : null}
          </FormControl>
        </div>

        <div className="form-btn" style={styles.formBtn}>
          <p style={styles.forgotPassword}>Forgot Password</p>
          <button style={styles.signInButton}>Sign In</button>
        </div>
        {loginError && <p style={styles.error}>{loginError}</p>}
      </form>
    </div>
  );
}

export default SignIn;

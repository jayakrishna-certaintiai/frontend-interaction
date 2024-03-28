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
import { useAuthContext } from "../../context/AuthProvider";
import toast, { Toaster } from "react-hot-toast";
import { NotificationContext } from "../../context/NotificationContext";
import { FilterListContext } from "../../context/FiltersListContext";

const validationSchema = yup.object({
  Email: yup
    .string("Enter your email")
    .required("Email is required")
    .email("Email is not valid"),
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

function SignIn({setIsLoginView}) {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const { login, setAuthState } = useAuthContext();
  const { fetchAlertData } = useContext(NotificationContext);
  const { parentFunction } = useContext(FilterListContext);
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
    toast.promise(
      (async () => {
        try {
          const response = await axios.post(`${BaseURL}/api/v1/auth/login`, {
            email: values.Email,
            password: values.Password,
          });
          const { rolesInfo, userInfo, tokens } = response.data.data;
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
          parentFunction();
          fetchAlertData();
          return response;          
        } catch (error) {
          console.error(
            "Login error",
            error.response?.data || "Something went wrong"
          );
          throw error.response
            ? error.response
            : new Error("Network or server error");
        }
      })(),
      {
        loading: "Login...",
        success: (response) => response.data.message || "Login successfull",
        error: (response) =>
          response.data?.error?.message || "Failed to login.",
      }
    );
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
          <div 
            style={styles.forgotPassword} 
            onClick={(e)=>setIsLoginView(false)}
          >
            Forgot Password
          </div>
          <button type="submit" style={styles.signInButton}>
            Sign In
          </button>
        </div>
      </form>
      <Toaster />
    </div>
  );
}

export default SignIn;

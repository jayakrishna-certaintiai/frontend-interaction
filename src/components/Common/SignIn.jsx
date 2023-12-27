import React, {useState} from 'react'
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  FormControl,
  IconButton,
  InputAdornment,
  InputBase,
} from "@mui/material";
import { useFormik } from "formik";
import * as yup from "yup";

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

function SignIn() {
    const [showPassword, setShowPassword] = useState(false);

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

      const handleFormSubmit = (val) => {
        console.log(val)
      };

      const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{ fontSize: "25px", fontWeight: "medium", color: "#404040", fontFamily:"Montserrat" }}
      >
        Sign In
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
        
          <div className="label" >Username</div>
          <FormControl fullWidth>
            <InputBase
              fullWidth
              type="text"
              className="input-border"
              placeholder="enter username"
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
              value={formik.values.Password}
              onChange={formik.handleChange}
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
            />
            {formik.touched.Password && Boolean(formik.errors.Password) ? (
              <p style={{ color: "red" }}>
                {formik.touched.Password && formik.errors.Password}
              </p>
            ) : null}
          </FormControl>
        </div>
        
        <div className="form-btn">
          <input type="submit" value="Sign In" className="btn" />
        </div>
      </form>
    </div>
  )
}

export default SignIn
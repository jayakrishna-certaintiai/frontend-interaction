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
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { BaseURL } from "../../constants/Baseurl";
import { useAuthContext } from "../../context/AuthProvider";
import OtpInput from "react-otp-input";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SetUp2faStep from "../../pages/login/SetUp2faStep";
import toast, { Toaster } from 'react-hot-toast';
// import { NotificationContext } from "../../context/NotificationContext";
import { FilterListContext } from "../../context/FiltersListContext";
import { color } from "highcharts";

const validationSchema = yup.object({
  Email: yup
    .string("Enter your email")
    .email("Enter a valid email")
    .required("Email is required"),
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
    fontSize: "1.5rem",
    fontWeight: 500,
    color: "#404040",
    paddingBottom: "15px",
  },
  instance: {
    fontSize: "1.2rem",
    fontWeight: 100,
    color: "#A0A0A0",
    paddingBottom: "8px",
    marginTop: "-40px"
  },
  txt: {
    marginBottom: "2%",
  },
  bluetxt: {
    color: "blue",
    marginBottom: "2%",
    fontWeight: 500
  },
  otpInput: {
    height: "1%",
    width: "120%",
  },
  header: {
    margin: "0.5% 0 2% 0",
    fontSize: "1.5rem",
    color: "#404040",
  },
  anchor: {
    fontWeight: 400, // Initial font weight
    "&:hover": {
      fontWeight: 300,
      textDecoration: "underline",
    },
    "&:hover > *": {
      // Increasing specificity
      fontWeight: "300 !important",
      textDecoration: "underline !important",
    },
  },
  anchor_hover: {
    color: "#fd5707",
    // textDecoration: "underline",
  },
  error: {
    color: "red",
  },
  img: {
    display: "block",
    margin: "auto",
  },
  formBtn: {
    // display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "1rem",
    marginBottom: "2rem",
  },
  forgotPassword: {
    textDecoration: "underline",
    fontSize: "13px",
    fontWeight: 500,
    color: "#FD5707",
    cursor: "pointer",
    marginTop: "-7%",
    marginLeft: "-55%"
  },
  contactSupport: {
    textDecoration: "underline",
    fontSize: "13px",
    fontWeight: 500,
    color: "#00A398",
    cursor: "pointer",
    marginTop: "-7%",
    marginLeft: "58%"
  },
  signInButton: {
    // color: "white",
    color: "black",
    backgroundColor: "#ffdcbf",
    // backgroundColor: "#00A398",
    borderRadius: "20px",
    height: "35px",
    width: "100%",
    border: "none",
    cursor: "pointer",
  },
  submitButton: {
    color: "white",
    backgroundColor: "#00A398",
    borderRadius: "20px",
    height: "30px",
    width: "",
    border: "none",
    cursor: "pointer",
    margin: "2% 75%",
  },
};

function SignIn({ setIsLoginView }) {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(null);
  const { login, setAuthState } = useAuthContext();
  // const { fetchAlertData } = useContext(NotificationContext);
  const { parentFunction } = useContext(FilterListContext);
  const navigate = useNavigate();
  const [loginValues, setLoginValues] = useState("");
  const [authCode, setAuthCode] = React.useState("");
  const [islogin, setIslogin] = useState(false);
  const [is2FaEnable, setIs2FaEnable] = useState(true);
  const [authError, setAuthError] = useState("");
  const [qrCode, setQrCode] = useState(null);
  const [reset2FaPage, setReset2FaPage] = useState(false);
  const [emailOtpPage, setEmailOtpPage] = useState(false);
  const [otp, setOtp] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [error, setError] = useState(null);
  const [cipher, setCipher] = useState("");
  const [verifyUser, setVerifyUser] = useState(false);
  const [resetTwoFa, setResetTwoFa] = useState(false);

  const handleAuthCode = (newValue) => {
    setAuthCode(newValue);
  };
  const formik = useFormik({
    initialValues: {
      Email: "",
      Password: "",
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      setLoginValues(values);
      handleFormSubmit(values);
    },
  });

  const handleVerify = async () => {
    toast.loading('Verifying...');
    if (authCode.toString().length < 6) {
      toast.dismiss();
      setAuthError("Please enter the authentication code.");
      return;
    }
    try {
      const response = await axios.post(`${BaseURL}/api/v1/auth/verify-otp`, {
        email: loginValues.Email,
        password: loginValues.Password,
        totp: authCode,
        verifyTotp: true
      });
      if (response.data.success) {
        const { rolesInfo, userInfo, tokens } = response.data.data;
        login();
        localStorage.setItem("userName", userInfo?.firstName + " " + userInfo?.lastName);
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
        // fetchAlertData();
        toast.dismiss();
      } else {
        toast.dismiss();
        setAuthError(
          "Verification failed. Please check the authentication code."
        );
      }
    } catch (error) {
      console.error("Error occurred while verifying user:", error);
      setAuthError(
        "Error occurred while verifying user. Please try again later."
      );
    }
    toast.dismiss();
  };

  const handleFormSubmit = async (values) => {
    setLoginValues(values);
    toast.loading('Login...');
    try {
      const response = await axios.post(`${BaseURL}/api/v1/auth/login`, {
        email: values.Email,
        password: values.Password,
      });
      const TwofaEnable = response?.data?.data?.TwoFA;
      setIs2FaEnable(response?.data?.data?.TwoFA);
      const isMfaRequired = response?.data?.data?.isMfaRequired;
      if (!isMfaRequired) {
        const { rolesInfo, userInfo, tokens } = response.data.data.data;
        login();
        localStorage.setItem("userName", userInfo?.firstName + " " + userInfo?.lastName);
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
        // fetchAlertData();
        toast.dismiss();
      } else {
        if (!TwofaEnable) {
          // setVerifyUser(true);
          await handleOtpSend({ ...values, verifyUser: true });
          setEmailOtpPage(true);
        }
        setIslogin(true);
        // if (response?.data?.data?.success) {
        //   setIslogin(true);
        // }
      }
      toast.dismiss();
    } catch (error) {
      console.error(
        "Login error",
        error.response?.data || "Something went wrong"
      );
      setLoginError("Invalid username or password");
      toast.dismiss();
    }
  };

  const handleReset2Fa = async () => {
    // setResetTwoFa(true);
    await handleOtpSend({ ...loginValues, resetTwoFa: true });
    // startResendTimer();
    // setIs2FaEnable(false);
  }

  const handleOtpSend = async (values) => {
    toast.loading('Otp Sending...');
    startResendTimer();
    setVerifyUser(values.verifyUser || false);
    setResetTwoFa(values.resetTwoFa || false);
    try {
      const response = await axios.post(`${BaseURL}/api/v1/auth/send-otp`, {
        email: values.Email,
        password: values.Password,
        verifyUser: values.verifyUser,
        resetTwoFa: values.resetTwoFa
      });
      const msgId = response.data.data.messageId;
      const msg = response.data.message;
      const resCipher = response.data.data.cipher;
      setCipher(resCipher);

      toast.dismiss();
      if (msgId == 1) {
        setAuthError(null);
        setEmailOtpPage(true);
      } else {
        toast.error("Something error occurred");
        setAuthError(msg);
      }
    } catch {
      setEmailOtpPage(true);
      setAuthError("Server Error");
      toast.dismiss();
    }
  }

  const handleOtpVerify = async () => {
    toast.loading('Verifying...');
    try {
      const response = await axios.post(`${BaseURL}/api/v1/auth/verify-otp`, {
        email: loginValues.Email,
        password: loginValues.Password,
        resetTwoFa: true,
        cipher: cipher,
        otp: otp
      });
      const msg = response?.data?.message;
      const qrcode = response?.data?.data?.QRCode;
      if (response?.data?.success) {
        setAuthError(null);
        setQrCode(qrcode);
        setEmailOtpPage(false);
        setIs2FaEnable(false);
      } else {
        toast.error("Something error occurred");
        setAuthError(msg);
      }
      toast.dismiss();
    } catch {
      setAuthError("Server Error");
      toast.dismiss();
    }
  }

  const handleOtp = (newValue) => {
    setOtp(newValue);
  };

  const startResendTimer = () => {
    setResendDisabled(true);
    const interval = setInterval(() => {
      setResendTimer((prevTimer) => {
        if (prevTimer === 0) {
          clearInterval(interval);
          setResendDisabled(false);
          return 30;
        } else {
          return prevTimer - 1;
        }
      });
    }, 1000);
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
      {islogin ? (
        <>
          <div className="form-group">
            {emailOtpPage ? (
              <>
                <div>
                  {/* {is2FaEnable && <ArrowBackIcon style={{ cursor: "pointer" }} onClick={() => setEmailOtpPage(false)} />} */}
                  <ArrowBackIcon style={{ cursor: "pointer" }}
                    onClick={() => {
                      if (is2FaEnable) {
                        setEmailOtpPage(false)
                      } else {
                        navigate("/");
                      }
                    }}
                  />
                </div>
                <div style={styles.title}>Verify Email OTP</div>

                <div className="label">Email OTP</div>
                <OtpInput
                  style={{ border: "1px solid black" }}
                  value={otp}
                  onChange={handleOtp}
                  numInputs={6}
                  renderSeparator={<span></span>}
                  isInputNum={true}
                  shouldAutoFocus={true}
                  inputStyle={{
                    border: "1px solid wheat",
                    borderRadius: "5px",
                    padding: "10px",
                    // backgroundClip: "cian",
                    backgroundColor: "#FAF9F6",
                    padding: "4%",
                    margin: "0.5rem 0.5rem 1rem 0",
                    width: "35%",
                    height: "100%",
                    fontSize: "1rem",
                    color: "#000",
                    fontWeight: "400",
                    caretColor: "blue",
                  }}
                  focusStyle={{
                    border: "1px solid #CFD3DB",
                    outline: "none",
                  }}
                  renderInput={(props) => <input {...props} />}
                />
                <div>
                  <button type="button" disabled={resendDisabled} onClick={() => handleOtpSend({ Email: loginValues.Email, Password: loginValues.Password, verifyUser: verifyUser, resetTwoFa: resetTwoFa })}>Resend OTP ({resendTimer}s)</button>
                  <button style={styles.submitButton} onClick={() => handleOtpVerify()}> Submit </button>
                </div>
                {authError && <div style={{ color: "red" }}>{authError}</div>}
              </>
            ) : (
              <>
                <h3 style={{ ...styles.title, paddingBottom: "2%", paddingTop: "4%" }}>
                  Log in to Certainti.ai
                </h3>
                {!is2FaEnable &&
                  <SetUp2faStep {...styles} qrCode={qrCode} />
                }
                <div style={styles.txt}>
                  Please enter the 6-digit authentication code displayed in your
                  authenticator app.
                </div>
                <div className="label">Authentication code</div>
                <OtpInput
                  style={{ border: "1px solid black" }}
                  value={authCode}
                  onChange={handleAuthCode}
                  numInputs={6}
                  renderSeparator={<span></span>}
                  isInputNum={true}
                  shouldAutoFocus={true}
                  inputStyle={{
                    border: "1px solid wheat",
                    borderRadius: "5px",
                    padding: "10px",
                    // backgroundClip: "cian",
                    backgroundColor: "#FAF9F6",
                    padding: "4%",
                    margin: "0.5rem 0.5rem 1rem 0",
                    width: "35%",
                    height: "100%",
                    fontSize: "1rem",
                    color: "#000",
                    fontWeight: "400",
                    caretColor: "blue",
                  }}
                  focusStyle={{
                    border: "1px solid #CFD3DB",
                    outline: "none",
                  }}
                  renderInput={(props) => <input {...props} />}
                />
                {authError && <div style={{ color: "red" }}>{authError}</div>}
                <div className="form-btn" style={styles.formBtn}>
                  {is2FaEnable && <div style={styles.forgotPassword} onClick={() => handleReset2Fa()}>Reset Code</div>}
                  <button style={styles.signInButton} onClick={handleVerify}> Submit </button>
                </div>
              </>
            )
            }
          </div>
        </>
      ) : (
        <>
          <div style={styles.instance}>Instance : C1000</div>
          <div style={styles.title}>Sign in to your account</div>
          <form onSubmit={formik.handleSubmit}>
            <div className="form-group">
              {/* <div className="label">Email Address</div> */}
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
                  sx={{ backgroundColor: "white" }}
                />
                {formik.touched.Email && Boolean(formik.errors.Email) ? (
                  <p style={{ color: "red" }}>
                    {formik.touched.Email && formik.errors.Email}
                  </p>
                ) : null}
              </FormControl>
            </div>
            <div className="form-group">
              {/* <div className="label">Password</div> */}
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
                        edge="end">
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

            <div className="form-btn" style={{ ...styles.formBtn, display: 'flex', flexDirection: 'column' }}>
              <button style={styles.signInButton}>Sign In</button>
            </div>
            <div className="form-btn" style={{ ...styles.formBtn, display: 'flex', flexDirection: 'column' }}>
              <Link to="/login/forgot-password" style={styles.forgotPassword}>
                Forgot Password ?
              </Link>
              <Link to="/login/contact-support" style={styles.contactSupport}>
                Contact Support
              </Link>
            </div>
            {loginError && <p style={styles.error}>{loginError}</p>}
          </form>
        </>
      )}
      <Toaster />
    </div>
  );
}

export default SignIn;




// import React, { useContext, useEffect, useState } from "react";
// // import "./forgotPassword.css";
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import { Visibility, VisibilityOff } from "@mui/icons-material";
// import {
//   FormControl,
//   IconButton,
//   InputAdornment,
//   InputBase,
// } from "@mui/material";
// import { useFormik } from "formik";
// import { Link, useNavigate } from "react-router-dom";
// import * as yup from "yup";
// import { BaseURL } from "../../constants/Baseurl";
// import OtpInput from "react-otp-input";
// import axios from "axios";
// import { act } from "react-dom/test-utils";
// import { browserHistory } from 'react-router'

// const styles = {
//   container: {
//     display: "flex",
//     flexDirection: "column",
//   },
//   title: {
//     fontSize: "1.7rem",
//     fontWeight: 500,
//     color: "#404040",
//     marginLeft: "-26px",
//     marginBottom: "8%"
//   },
//   title1: {
//     fontSize: "1.3rem",
//     fontWeight: 500,
//     color: "#404040",
//     // marginLeft: "-32px",
//     marginTop: "-2%"
//   },
//   instance: {
//     fontSize: "1.2rem",
//     fontWeight: 100,
//     color: "#A0A0A0",
//     paddingBottom: "8px",
//     marginTop: "-40px"
//   },
//   txt: {
//     marginBottom: "2%",
//   },
//   bluetxt: {
//     color: "blue",
//     marginBottom: "2%",
//   },
//   otpInput: {
//     height: "1%",
//     width: "120%",
//   },
//   header: {
//     margin: "0.5% 0 2% 0",
//     fontSize: "1.2rem",
//   },
//   anchor: {
//     "&:hover": {
//       fontWeight: 300,
//       color: "blue",
//       textDecoration: "underline",
//     },
//   },
//   error: {
//     color: "red",
//   },
//   img: {
//     marginLeft: "-2%",
//   },
//   formBtn: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     marginTop: "2rem",
//     marginBottom: "2rem",
//   },
//   forgotPassword: {
//     textDecoration: "underline",
//     fontSize: "13px",
//     fontWeight: 500,
//     color: "#00A398",
//     cursor: "pointer",
//   },
//   submitButton: {
//     color: "black",
//     backgroundColor: "#ffdcbf",
//     borderRadius: "20px",
//     height: "35px",
//     width: "93%",
//     border: "none",
//     cursor: "pointer",
//     marginLeft: "-0.5%",
//     marginTop: "-2%"
//   },
// };

// const validationSchemaemail = yup.object({
//   Email: yup
//     .string("Enter your email")
//     .email("Enter a valid email")
//     .required("Email is required"),
// });

// const validationSchemaepassword = yup.object({
//   Password: yup
//     .string("Enter your password")
//     .matches(
//       /^.*(?=.{8,})((?=.*[!@#$%^&*()\-_=+{};:,<.>]){1})(?=.*\d)((?=.*[a-z]){1})((?=.*[A-Z]){1}).*$/,
//       "Password must contain at least 8 characters, one uppercase, one number and one special case character"
//     )
//     .required("Password is required"),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref("Password"), null], "Passwords must match")
//     .required("Required"),
// });

// const ForgotPasswords = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState(null);
//   const [loginValues, setLoginValues] = useState("");
//   const [isOtpSend, setIsOtpSend] = useState(false);
//   const [otp, setOtp] = useState("")
//   const [otpValid, setOtpValid] = useState(false);
//   const [resendTimer, setResendTimer] = useState(30);
//   const [resendDisabled, setResendDisabled] = useState(false);
//   const [cipher, setCipher] = useState("");
//   const [errorID, setErrorId] = useState(null);
//   const [passwordChangeSucess, setPasswordChangeSucess] = useState(false);

//   const navigate = useNavigate();
//   const handleOtp = (newValue) => {
//     setOtp(newValue);
//   };

//   const formik = useFormik({
//     initialValues: {
//       Email: "",
//       Password: "",
//     },
//     validationSchema: otpValid ? validationSchemaepassword : validationSchemaemail,
//     onSubmit: (values) => {
//       setLoginValues(values);
//       handleFormSubmit(values);
//     },
//   });

//   const handleClickShowPassword = () => {
//     setShowPassword(!showPassword);
//   };

//   const handleClickConfirmShowPassword = () => {
//     setShowConfirmPassword(!showConfirmPassword);
//   };

//   const handleMouseDownPassword = (event) => {
//     event.preventDefault();
//   };

//   useEffect(() => {
//     setEmail(formik.values.Email);
//   }, [formik.values.Email]);

//   const handleEmailChange = (e) => {
//     setEmail(e.target.value);
//     formik.setFieldValue("Email", e.target.value);
//   };

//   useEffect(() => {
//     setPassword(formik.values.Password);
//   }, [formik.values.Password]);

//   const handlePasswordChange = (e) => {
//     setPassword(e.target.value);
//     formik.setFieldValue("Password", e.target.value);
//   };

//   const handleVerify = async () => {
//     if (otp.toString().length < 6) {
//       setError("Please enter the OTP");
//       return;
//     } else {
//       try {
//         const response = await axios.post(`${BaseURL}/api/v1/auth/verify-otp`, {
//           email: email,
//           otp: otp,
//           forgotPassword: true,
//         });
//         const msgId = response.data.data.messageId;
//         const msg = response.data.message;
//         const resCipher = response.data.data.cipher;
//         if (msgId === 1) {
//           setError(null);
//           setIsOtpSend(false);
//           setOtpValid(true);
//           setCipher(resCipher);
//         } else {
//           setError(msg);
//           setErrorId(-1);
//         }

//       } catch {
//         setError("Server Error");
//         setErrorId(-1);
//       }
//       return;
//     }
//   }

//   const handleOtpSend = async (values) => {
//     try {
//       const response = await axios.post(`${BaseURL}/api/v1/auth/send-otp`, {
//         email: values.Email,
//         forgotPassword: true
//       });
//       const msgId = response.data.data.messageId;
//       const msg = response.data.message;
//       const resCipher = response.data.data.cipher;
//       if (msgId === 1) {
//         setError(null);
//         setIsOtpSend(true);
//         startResendTimer();

//       } else {
//         setError(msg);
//         setErrorId(msgId);
//       }
//     } catch (error) {
//       setError(error?.response?.data?.message || "Server Error");
//       setErrorId(-1);
//     }
//   }

//   const handleSetNewPassword = async (values) => {
//     try {
//       const response = await axios.post(`${BaseURL}/api/v1/auth/change-password`, {
//         email: values.Email,
//         newPassword: values.confirmPassword,
//         cipher: cipher
//       });
//       const msgId = response.data.data.messageId;
//       const msg = response.data.message;
//       if (msgId === 1) {
//         setPasswordChangeSucess(true)
//         setError(null);
//         setResendTimer(3);
//         startResendTimer();
//         setTimeout(() => {
//           navigate("/login");
//         }, 3000);
//       } else {
//         setError(msg);
//         setErrorId(msgId);
//       }
//     } catch {
//       setError("Server Error");
//       setErrorId(-1);
//     }
//   }

//   const handleFormSubmit = async (values) => {

//     if (!otpValid && !isOtpSend) {
//       handleOtpSend(values);
//     } else {
//       if (otpValid) {
//         handleSetNewPassword(values);
//       }
//     }
//   };

//   const startResendTimer = () => {
//     setResendDisabled(true);
//     const interval = setInterval(() => {
//       setResendTimer((prevTimer) => {
//         if (prevTimer === 0) {
//           clearInterval(interval);
//           setResendDisabled(false);
//           return 30;
//         } else {
//           return prevTimer - 1;
//         }
//       });
//     }, 1000);
//   };

//   return (
//     <div style={styles.container}>
//       {passwordChangeSucess ?
//         <>
//           <div style={{ textAlign: 'center', margin: '50px auto' }}>
//             <span style={{ fontSize: '1.5rem', color: 'green', marginRight: '10px' }}>&#10004;</span>
//             <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'green', display: 'inline-block' }}>
//               Password changed successfully!
//             </p>
//             <p>Redirecting to login page in {resendTimer} seconds...</p>
//           </div>
//         </>
//         :
//         <>
//           {!otpValid ?
//             <>
//               {/* <Link to="/login">
//                                 <ArrowBackIcon />
//                             </Link> */}
//               <div style={styles.instance}>Instance : C1000</div>
//               <div style={styles.title}>
//                 <Link to="/login">
//                   <ArrowBackIcon style={{ color: "#FD5707" }} />
//                 </Link>
//                 Forgot Password
//               </div>

//             </>
//             :
//             <div style={styles.title}>Reset Password</div>
//           }
//           <div style={styles.title1}>Enter your register email address.</div>
//           <form onSubmit={formik.handleSubmit}>
//             {!otpValid ?
//               <div className="form-group">
//                 {/* <a>Enter your register email address.</a> */}
//                 <div className="label">Email Address</div>
//                 <FormControl>
//                   <InputBase
//                     fullWidth
//                     style={{ width: '300px' }}
//                     type="text"
//                     className="input-border"
//                     placeholder="Enter email address"
//                     name="Email"
//                     value={email}
//                     onChange={formik.handleChange}
//                     variant="standard"
//                     disabled={isOtpSend ? true : false}
//                   />
//                   {formik.touched.Email && Boolean(formik.errors.Email) ? (
//                     <p style={{ color: "red" }}>
//                       {formik.touched.Email && formik.errors.Email}
//                     </p>
//                   ) : null}
//                   {isOtpSend &&
//                     <>
//                       <div className="label">OTP</div>
//                       <OtpInput
//                         style={{ border: "1px solid black" }}
//                         value={otp}
//                         onChange={handleOtp}
//                         numInputs={6}
//                         renderSeparator={<span></span>}
//                         isInputNum={true}
//                         shouldAutoFocus={true}
//                         inputStyle={{
//                           border: "1px solid wheat",
//                           borderRadius: "5px",
//                           padding: "10px",
//                           // backgroundClip: "cian",
//                           backgroundColor: "#FAF9F6",
//                           padding: "4%",
//                           margin: "0.5rem 0.5rem 1rem 0",
//                           width: "7%",
//                           height: "8%",
//                           fontSize: "1rem",
//                           color: "#000",
//                           fontWeight: "400",
//                           caretColor: "blue",
//                         }}
//                         focusStyle={{
//                           border: "1px solid #CFD3DB",
//                           outline: "none",
//                         }}
//                         renderInput={(props) => <input {...props} />}
//                       />
//                       <div>
//                         <button type="button" disabled={resendDisabled} onClick={() => handleOtpSend({ Email: email })}>Resend OTP ({resendTimer}s)</button>
//                       </div>
//                       {/* {authError && <div style={{ color: "red" }}>{authError}</div>} */}
//                     </>
//                   }
//                 </FormControl>
//               </div>
//               :
//               <>
//                 <div className="form-group">
//                   <div className="label">Password</div>
//                   <FormControl fullWidth>
//                     <InputBase
//                       fullWidth
//                       type={showPassword ? "text" : "password"}
//                       placeholder="enter password"
//                       name="Password"
//                       className="input-border"
//                       value={password}
//                       onChange={handlePasswordChange}
//                       variant="standard"
//                       endAdornment={
//                         <InputAdornment position="end">
//                           <IconButton
//                             aria-label="toggle password visibility"
//                             onClick={handleClickShowPassword}
//                             onMouseDown={handleMouseDownPassword}
//                             edge="end">
//                             {showPassword ? <VisibilityOff /> : <Visibility />}
//                           </IconButton>
//                         </InputAdornment>
//                       }
//                       key={showPassword ? "visible" : "hidden"}
//                     />
//                     {formik.touched.Password && Boolean(formik.errors.Password) ? (
//                       <p style={styles.error}>
//                         {formik.touched.Password && formik.errors.Password}
//                       </p>
//                     ) : null}
//                   </FormControl>
//                 </div>
//                 <div className="form-group">
//                   <div className="label">Confirm Password</div>
//                   <FormControl fullWidth>
//                     <InputBase
//                       fullWidth
//                       type={showConfirmPassword ? 'text' : 'password'}
//                       placeholder="Confirm password"
//                       name="confirmPassword"
//                       className="input-border"
//                       value={formik.values.confirmPassword}
//                       onChange={formik.handleChange}
//                       variant="standard"
//                       endAdornment={
//                         <InputAdornment position="end">
//                           <IconButton
//                             aria-label="toggle password visibility"
//                             onClick={handleClickConfirmShowPassword}
//                             onMouseDown={handleMouseDownPassword}
//                             edge="end">
//                             {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
//                           </IconButton>
//                         </InputAdornment>
//                       }
//                     />
//                     {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
//                       <p style={styles.error}>{formik.errors.confirmPassword}</p>
//                     ) : null}
//                   </FormControl>
//                 </div>
//               </>
//             }

//             {error && <p style={styles.error}>{error}</p>}

//             <div className="form-btn" style={styles.formBtn}>
//               {!isOtpSend ?
//                 <button style={styles.submitButton}>{otpValid ? "Submit" : "Continue"}</button>
//                 :
//                 <button style={styles.submitButton} onClick={() => { handleVerify() }}> Submit </button>
//               }
//             </div>
//           </form>
//         </>
//       }
//     </div>
//   );
// };

// export default ForgotPasswords;
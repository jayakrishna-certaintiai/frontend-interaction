import { Button, Typography } from '@mui/material';
import { useState } from 'react';
import OTPInput from 'react-otp-input';

const SurveyOtpPage = ({ pageDetails, handleSubmit, authError,pageName = "" }) => {
    const [isOtpSend, setIsOtpSend] = useState(true);
    const [otp, setOtp] = useState("");
    const [otpError, setOtpError] = useState(false);
    const handleOtp = (value) => {
        if (value.length === 6) {
            setOtpError(false);
        }
        setOtp(value);
    };

    const handle_Submit = () => {
        if (otp.length === 6) {
            handleSubmit(otp);
        } else {
            setOtpError(true);
        }
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1em' , marginTop:'10%', paddingBottom:'15%'}}>
            <div style={{ marginBottom: '0.5em' }}>
                <Typography variant="body1" sx={{ marginBottom: '2em' }}>Hello {pageDetails?.name}!</Typography>
                <Typography variant="body1" sx={{ marginBottom: '0.5em' }}>This {pageName} is sent by <span style={{ fontWeight: 'bold' }}>{pageDetails?.company}</span></Typography>
                <Typography variant="body1" sx={{ marginBottom: '0.5em' }}>
                    To start enter OTP sent to your Email ({pageDetails?.userEmail})
                </Typography>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', maxWidth: '500px' }}>
                <OTPInput
                    value={otp}
                    onChange={handleOtp}
                    numInputs={6}
                    renderSeparator={<span></span>}
                    isInputNum={true}
                    shouldAutoFocus={true}
                    inputStyle={{
                        border: "1px solid #29B1A8",
                        borderRadius: "5px",
                        padding: "10px",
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
                <Button type="submit" variant="contained" color="primary" onClick={handle_Submit}>
                    Go
                </Button>
            </div>
            {authError && <div style={{ color: "red" }}>{authError}</div>}
            {otpError && <div style={{ color: "red" }}>Please fill otp fields</div>}
        </div>
    )
}

export default SurveyOtpPage;

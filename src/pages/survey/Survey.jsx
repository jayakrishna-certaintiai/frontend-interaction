import React, { useState } from 'react';
import { Button, Typography } from '@mui/material';
import { CompanyLogo } from "../../constants/Baseurl";
import CertaintiIcon from "../../assets/login-certainti.png";
import OTPInput from 'react-otp-input';
import { Email } from '@mui/icons-material';

const Survey = () => {
    const [isOtpSend, setIsOtpSend] = useState(true);
    const [pageDetails, setPageDetails] = useState({
        name: 'Sharad Kelkar',
        company: 'RESDEV Tax Consultants',
        userEmail: 'sh***.***kar@in******sols.uk',
        createdBy: 'Pushpa Lakkala',
        sentBy: 'Pushpa.lakkala@resdev.com',
        supportEmail: 'support@certainti.ai'
    });
    const [otp, setOtp] = useState("");
    const handleOtp = (value) => {
        setOtp(value);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1em', height: '100vh' }}>
            <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '1em', width: '100%' }}>
                <img src={CompanyLogo} alt="RESDEV Logo" style={{ width: '100px' }} />
            </header>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1em' }}>
                <div style={{ marginBottom: '0.5em' }}>
                    <Typography variant="body1" sx={{ marginBottom: '2em' }}>Hello {pageDetails?.name}!</Typography>
                    <Typography variant="body1" sx={{ marginBottom: '0.5em' }}>This survey is sent by <span style={{ fontWeight: 'bold' }}>{pageDetails?.company}</span></Typography>
                    <Typography variant="body1" sx={{ marginBottom: '0.5em' }}>
                        To start enter OTP sent to your Email ({pageDetails?.userEmail})
                    </Typography>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', maxWidth: '500px' }}>
                    <OTPInput
                        style={{ border: "1px solid black" }}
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
                    {/* {authError && <div style={{ color: "red" }}>{authError}</div>} */}
                    <Button type="submit" variant="contained" color="primary">
                        Go
                    </Button>
                </div>
            </div>
            <footer style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '1em', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ paddingTop: '1em' }}>Created by - {pageDetails?.createdBy}</div>
                    <div>
                        Powered by <img src={CertaintiIcon} alt="Certaintini Logo" style={{ width: '150px' }} />
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>Sent by - {pageDetails?.sentBy}</div>
                    <div>
                        for any queries, suggestions and raising issues please write to us -
                        <a href={`mailto:${pageDetails?.supportEmail}`} style={{ color: '#29B1A8' }}> {pageDetails?.supportEmail}</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Survey;

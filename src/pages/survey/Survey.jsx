import React, { useState } from 'react';
import { CompanyLogo } from "../../constants/Baseurl";
import CertaintiIcon from "../../assets/login-certainti.png";

import { Email } from '@mui/icons-material';
import SurveyQuestions from './surveyComponent/SurveyQuestions';
import SurveyOtpPage from './surveyComponent/SurveyOtpPage';
import { Divider } from '@mui/material';
import { color } from 'highcharts';

const Survey = () => {
    const [isValidate, setIsValidate] = useState(false);
    const [pageDetails, setPageDetails] = useState({
        name: 'Sharad Kelkar',
        company: 'RESDEV Tax Consultants',
        userEmail: 'sh***.***kar@in******sols.uk',
        createdBy: 'Pushpa Lakkala',
        sentBy: 'Pushpa.lakkala@resdev.com',
        supportEmail: 'support@certainti.ai',
        projectName: 'Auto Generation of Health Records',
        clientName: 'Infinity Solutions, United Kingdom',
        surveyDate: '24th April 2024',
    });
    const [authOtpError, setAuthOtpError] = useState();
    const handleOtpSubmit = (otp) => {
        setIsValidate(true);
        setAuthOtpError("Otp invalid");
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1em', height: '100vh' }}>
            <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '1em', width: '100%' }}>
                <img src={CompanyLogo} alt="RESDEV Logo" style={{ width: '100px' }} />
                {isValidate &&
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <div >{pageDetails?.name}</div>
                            <div>{pageDetails?.clientName}</div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '5px' }}>
                            <div>Project Name - {pageDetails?.projectName}</div>
                            <div>
                                {pageDetails?.surveyDate}
                            </div>
                        </div>
                        <Divider style={{ borderColor: '#29B1A8', borderWidth: '1px', }} />
                    </>
                }
            </header>

            {isValidate ?
                <SurveyQuestions />
                :
                <SurveyOtpPage
                    pageDetails={pageDetails}
                    handleSubmit={handleOtpSubmit}
                    authError={authOtpError}
                />
            }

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

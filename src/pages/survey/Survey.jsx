import React, { useEffect, useState } from 'react';
import { CompanyLogo } from "../../constants/Baseurl";
import CertaintiIcon from "../../assets/login-certainti.png";
import defaultCompanyLogo from "../../assets/artificial-intelligence.png";
import { Email } from '@mui/icons-material';
import SurveyQuestions from './surveyComponent/SurveyQuestions';
import SurveyOtpPage from './surveyComponent/SurveyOtpPage';
import { Divider } from '@mui/material';
import { color } from 'highcharts';
import { useLocation } from 'react-router-dom';
import { BaseURL } from "../../constants/Baseurl";
import axios from 'axios';
import toast, { Toaster } from "react-hot-toast";

const Survey = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const verifycode = queryParams.get('verifycode');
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
    const [urlValid, setUrlValid] = useState(false);
    const [verifyMessage, setVerifyMessage] = useState("Please wait...");
    const [questinsAswer, setQuestionAnswer] = useState([]);
    const [cipher, setCipher] = useState();

    const verifyUrl = async () => {
        try {
            const response = await axios.get(
                `${BaseURL}/api/v1/survey/${verifycode}/authenticate`,
            );
            setUrlValid(true);
            setPageDetails(response?.data?.data);
            setCipher(response?.data?.data?.cipher);
        } catch (error) {
            setUrlValid(false);
            setVerifyMessage("url invalid")
        }
    }

    useEffect(() => {
        verifyUrl();
        // console.log("verifycode", verifycode);
    }, []);

    const verifyOtp = async (otp) => {
        toast.loading('Verifying otp...');
        try {
            const response = await axios.post(
                `${BaseURL}/api/v1/survey/${verifycode}/verifyotp`,
                {
                    cipher: cipher,
                    otp: otp
                }
            );
            const questionsAndANswers = response?.data?.data?.questionsAndANswers?.map((element, index)=>{
                if(element?.answer === null){
                    return(
                        {
                            "questionId": element.questionId,
                            "question": element.question,
                            "answer": '',
                            "sequence": element.sequence
                        }
                    )
                }
                return(
                    {
                        "questionId": element.questionId,
                        "question": element.question,
                        "answer": element.answer,
                        "sequence": element.sequence
                    }
                )
            })
            setQuestionAnswer(questionsAndANswers);
            setIsValidate(true);
            setCipher(response?.data?.data?.cipher);
            toast.dismiss();
            toast.success(`Verify successfully`);
        } catch (error) {
            setIsValidate(false);
            setAuthOtpError("Otp invalid");
            toast.dismiss();
            toast.error(error?.response?.data.message || 'Failed to verify otp. Server Error !');
        }
    }

    const handleOtpSubmit = (otp) => {
        verifyOtp(otp);
    };

    return (<>
        {!urlValid ?
            <div style={{
                justifyContent: 'center',
                fontSize: 26,
                color: '#29B1A8', // Change the text color to blue
                padding: '10px', // Add padding of 10px
                backgroundColor: '#f8f9fa' // Set a light grey background color
            }}>
                {verifyMessage}
            </div>

            :
            <div>
                <header style={{ top: 0, left: 0, right: 0, zIndex: 100, padding: '1em', width: '100%' }}>
                    <img src={CompanyLogo || defaultCompanyLogo} alt="RESDEV Logo" style={{ width: '100px' }} />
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
                    <SurveyQuestions questinsAswer={questinsAswer} cipher={cipher} verifycode={verifycode}/>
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
                <Toaster />
            </div>
        }
    </>
    );
};

export default Survey;

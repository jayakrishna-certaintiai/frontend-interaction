import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    IconButton,
    Avatar,
    Divider,
    InputAdornment,
    Paper,
    Drawer,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Button,
    Autocomplete,
    Grid,
    Tooltip,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    AppBar,
    Toolbar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material';
import { 
    Send, 
    AttachFile, 
    Mic, 
    SmartToy, 
    Person, 
    Search,
    History,
    Add,
    Delete,
    Settings,
    Summarize,
    Assignment,
    FolderOpen,
    CalendarToday,
    AccountCircle,
    ArrowBack,
    Chat,
    Close,
} from '@mui/icons-material';
import { useHasAccessToFeature } from '../../utils/helper/HasAccessToFeature';

const styles = {
    mainContainer: {
        height: '100vh',
        display: 'flex',
        background: '#ffffff',
        overflow: 'hidden',
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
    // Sidebar styles (matching website design exactly)
    sidebar: {
        width: '280px',
        background: '#f8f9fa',
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
        border: 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    sidebarHeader: {
        padding: '24px 20px',
        borderBottom: '1px solid #e8eaed',
        background: '#ffffff',
        borderRadius: '0 25px 0 0',
        color: '#202124',
    },
    headerTitle: {
        fontSize: '18px',
        fontWeight: 700,
        marginBottom: '8px',
        color: '#202124',
    },
    headerSubtitle: {
        fontSize: '12px',
        opacity: 0.7,
        color: '#5f6368',
    },
    actionButtons: {
        display: 'flex',
        gap: '12px',
        marginTop: '16px',
    },
    backButton: {
        backgroundColor: '#00A398',
        color: 'white',
        borderRadius: '12px',
        padding: '8px 16px',
        fontSize: '12px',
        fontWeight: 600,
        textTransform: 'none',
        minHeight: '36px',
        '&:hover': {
            backgroundColor: '#008a80',
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(0, 163, 152, 0.3)',
        },
        transition: 'all 0.2s ease',
    },
    newChatButton: {
        backgroundColor: '#00A398',
        color: 'white',
        borderRadius: '12px',
        padding: '8px 16px',
        fontSize: '12px',
        fontWeight: 600,
        textTransform: 'none',
        minHeight: '36px',
        '&:hover': {
            backgroundColor: '#008a80',
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(0, 163, 152, 0.3)',
        },
        transition: 'all 0.2s ease',
    },
    // Project selection section
    projectSection: {
        padding: '16px 20px',
        borderBottom: '1px solid #e8eaed',
    },
    sectionTitle: {
        fontSize: '13px',
        fontWeight: 600,
        color: '#5f6368',
        marginBottom: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    projectSelector: {
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        padding: '12px 16px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: '1px solid #e8eaed',
        '&:hover': {
            backgroundColor: '#e8f0fe',
            borderColor: '#1976d2',
            boxShadow: '0 2px 8px rgba(25, 118, 210, 0.15)',
        },
    },
    selectedProject: {
        backgroundColor: '#e8f0fe',
        borderColor: '#1976d2',
        color: '#1976d2',
    },
    projectSelectorText: {
        fontSize: '14px',
        fontWeight: 500,
        color: '#202124',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    projectName: {
        fontSize: '13px',
        color: '#5f6368',
        marginTop: '4px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    // ChatGPT-style history section
    historySection: {
        flex: 1,
        padding: '16px 20px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
    },
    historyHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
    },
    historyTitle: {
        fontSize: '13px',
        fontWeight: 600,
        color: '#5f6368',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    clearHistoryButton: {
        color: '#5f6368',
        fontSize: '12px',
        padding: '4px 8px',
        minWidth: 'auto',
        '&:hover': {
            backgroundColor: '#f1f3f4',
            color: '#d93025',
        },
    },
    historyList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    historyItem: {
        backgroundColor: 'transparent',
        borderRadius: '8px',
        padding: '12px 12px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: 'none',
        position: 'relative',
        '&:hover': {
            backgroundColor: '#f1f3f4',
        },
        '&.active': {
            backgroundColor: '#e8f0fe',
            '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '3px',
                backgroundColor: '#1976d2',
                borderRadius: '0 2px 2px 0',
            },
        },
    },
    historyItemTitle: {
        fontSize: '14px',
        fontWeight: 500,
        color: '#202124',
        lineHeight: 1.3,
        marginBottom: '2px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    historyItemProject: {
        fontSize: '12px',
        color: '#1976d2',
        fontWeight: 500,
        marginBottom: '2px',
    },
    historyItemTime: {
        fontSize: '11px',
        color: '#5f6368',
    },
    // Project selection modal
    projectModal: {
        '& .MuiDialog-paper': {
            borderRadius: '24px',
            maxWidth: '900px',
            width: '95%',
            maxHeight: '85vh',
            boxShadow: '0 24px 38px 3px rgba(0,0,0,0.14), 0 9px 46px 8px rgba(0,0,0,0.12), 0 11px 15px -7px rgba(0,0,0,0.20)',
        },
    },
    projectModalHeader: {
        background: '#ffffff',
        color: '#202124',
        padding: '24px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: '24px 24px 0 0',
        borderBottom: '1px solid #e8eaed',
    },
    projectModalTitle: {
        fontWeight: 700,
        fontSize: '24px',
        color: '#202124',
    },
    projectModalContent: {
        padding: '32px',
        background: '#fafbfc',
    },
    projectSearchField: {
        marginBottom: '24px',
        '& .MuiOutlinedInput-root': {
            borderRadius: '16px',
            backgroundColor: '#ffffff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            border: 'none',
            '&:hover fieldset': {
                borderColor: '#1976d2',
            },
            '&.Mui-focused fieldset': {
                borderColor: '#1976d2',
                borderWidth: '2px',
            },
        },
        '& .MuiOutlinedInput-input': {
            padding: '16px 20px',
            fontSize: '16px',
        },
    },
    projectGrid: {
        maxHeight: '500px',
        overflowY: 'auto',
        padding: '8px',
        '&::-webkit-scrollbar': {
            width: '6px',
        },
        '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f3f4',
            borderRadius: '3px',
        },
        '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#dadce0',
            borderRadius: '3px',
            '&:hover': {
                backgroundColor: '#bdc1c6',
            },
        },
    },
    projectCard: {
        borderRadius: '16px',
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '1px solid #e8eaed',
        backgroundColor: '#ffffff',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
            transform: 'translateY(-4px)',
            borderColor: '#1976d2',
        },
        '&.selected': {
            backgroundColor: '#e8f0fe',
            borderColor: '#1976d2',
            borderWidth: '2px',
            boxShadow: '0 4px 20px rgba(25, 118, 210, 0.25)',
        },
    },
    projectCode: {
        fontSize: '12px',
        fontWeight: 700,
        color: '#1976d2',
        marginBottom: '8px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    projectCardName: {
        fontSize: '16px',
        fontWeight: 600,
        color: '#202124',
        marginBottom: '12px',
        lineHeight: 1.4,
        flex: 1,
    },
    projectDetails: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    projectDetail: {
        fontSize: '12px',
        color: '#5f6368',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: 500,
    },
    projectStatus: {
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '10px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        alignSelf: 'flex-start',
        marginTop: '8px',
    },
    statusActive: {
        backgroundColor: '#e8f5e8',
        color: '#137333',
    },
    statusProgress: {
        backgroundColor: '#fef7e0',
        color: '#b06000',
    },
    statusCompleted: {
        backgroundColor: '#e8f0fe',
        color: '#1976d2',
    },
    statusPlanning: {
        backgroundColor: '#f3e8ff',
        color: '#7b1fa2',
    },
    // Main chat area styles (enhanced website design)
    chatArea: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: '#ffffff',
        borderRadius: '25px 0 0 25px',
        margin: '0',
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
        overflow: 'hidden',
        position: 'relative',
    },
    chatHeader: {
        background: '#ffffff',
        padding: '24px 32px',
        color: '#202124',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: '0',
        borderBottom: '1px solid #e8eaed',
    },
    chatHeaderLeft: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
    },
    projectDetailsHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '12px',
    },
    projectIcon: {
        backgroundColor: '#e8f0fe',
        color: '#1976d2',
        borderRadius: '12px',
        padding: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    projectHeaderInfo: {
        flex: 1,
    },
    projectTitle: {
        fontWeight: 700,
        fontSize: '20px',
        marginBottom: '4px',
        color: '#202124',
    },
    projectCode: {
        fontSize: '14px',
        color: '#FD5707',
        fontWeight: 600,
    },
    projectMetrics: {
        display: 'flex',
        gap: '24px',
        alignItems: 'center',
    },
    projectMetric: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '12px',
        color: '#5f6368',
    },
    chatTitle: {
        fontWeight: 700,
        fontSize: '28px',
        marginBottom: '4px',
    },
    chatSubtitle: {
        fontSize: '14px',
        opacity: 0.9,
    },
    selectedProjectInfo: {
        background: '#f8f9fa',
        borderRadius: '16px',
        padding: '16px 20px',
        fontSize: '12px',
        minWidth: '240px',
        border: '1px solid #e8eaed',
    },
    messagesContainer: {
        flex: 1,
        overflowY: 'auto',
        padding: '24px 32px',
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        '&::-webkit-scrollbar': {
            width: '6px',
        },
        '&::-webkit-scrollbar-track': {
            backgroundColor: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#dadce0',
            borderRadius: '3px',
            '&:hover': {
                backgroundColor: '#bdc1c6',
            },
        },
    },
    messageWrapper: {
        display: 'flex',
        marginBottom: '20px',
        alignItems: 'flex-start',
    },
    userMessageWrapper: {
        justifyContent: 'flex-end',
    },
    assistantMessageWrapper: {
        justifyContent: 'flex-start',
    },
    messageCard: {
        maxWidth: '75%',
        borderRadius: '20px',
        padding: '16px 20px',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
        position: 'relative',
    },
    userMessage: {
        background: 'linear-gradient(135deg, #FD5707 0%, #ff7b3f 100%)',
        color: 'white',
        marginLeft: '16px',
        borderBottomRightRadius: '8px',
    },
    assistantMessage: {
        background: '#ffffff',
        color: '#202124',
        marginRight: '16px',
        border: '1px solid #e8eaed',
        borderBottomLeftRadius: '8px',
    },
    messageText: {
        fontSize: '14px',
        lineHeight: 1.6,
        margin: 0,
        whiteSpace: 'pre-wrap',
        fontWeight: 400,
    },
    messageTime: {
        fontSize: '11px',
        opacity: 0.7,
        marginTop: '8px',
        fontWeight: 500,
    },
    inputContainer: {
        padding: '24px 32px',
        background: '#ffffff',
        borderTop: '1px solid #e8eaed',
    },
    inputWrapper: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: '12px',
        maxWidth: '100%',
        position: 'relative',
    },
    inputField: {
        flex: 1,
        '& .MuiOutlinedInput-root': {
            borderRadius: '24px',
            backgroundColor: '#f8f9fa',
            minHeight: '56px',
            fontSize: '14px',
            paddingRight: '120px',
            '&:hover fieldset': {
                borderColor: '#FD5707',
            },
            '&.Mui-focused fieldset': {
                borderColor: '#FD5707',
                borderWidth: '2px',
            },
        },
        '& .MuiOutlinedInput-input': {
            padding: '16px 20px',
        },
    },
    inputActions: {
        position: 'absolute',
        right: '8px',
        bottom: '8px',
        display: 'flex',
        gap: '8px',
        zIndex: 1,
    },
    actionButton: {
        width: '40px',
        height: '40px',
        borderRadius: '20px',
        backgroundColor: 'transparent',
        color: '#5f6368',
        border: 'none',
        '&:hover': {
            backgroundColor: '#f1f3f4',
            color: '#202124',
        },
    },
    sendButton: {
        backgroundColor: '#FD5707',
        color: 'white',
        width: '40px',
        height: '40px',
        borderRadius: '20px',
        border: 'none',
        '&:hover': {
            backgroundColor: '#e64a06',
            boxShadow: '0 4px 12px rgba(253, 87, 7, 0.3)',
        },
        '&:disabled': {
            backgroundColor: '#dadce0',
            color: '#9aa0a6',
        },
    },
    projectSummaryButton: {
        backgroundColor: '#1976d2',
        color: 'white',
        width: '40px',
        height: '40px',
        borderRadius: '20px',
        border: 'none',
        '&:hover': {
            backgroundColor: '#1565c0',
            boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
        },
        '&:disabled': {
            backgroundColor: '#dadce0',
            color: '#9aa0a6',
        },
    },
    avatar: {
        width: 40,
        height: 40,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
    },
    userAvatar: {
        backgroundColor: '#FD5707',
    },
    assistantAvatar: {
        backgroundColor: '#667eea',
    },
    typingIndicator: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '16px 20px',
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        borderBottomLeftRadius: '8px',
        maxWidth: '75%',
        marginRight: '16px',
        border: '1px solid #e8eaed',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
    },
    typingDots: {
        display: 'flex',
        gap: '4px',
    },
    typingDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: '#5f6368',
        animation: 'typingAnimation 1.4s infinite',
        '&:nth-child(2)': {
            animationDelay: '0.2s',
        },
        '&:nth-child(3)': {
            animationDelay: '0.4s',
        },
    },
};

// Add keyframes for typing animation
const globalStyles = `
@keyframes typingAnimation {
    0%, 60%, 100% {
        transform: translateY(0);
        opacity: 0.4;
    }
    30% {
        transform: translateY(-10px);
        opacity: 1;
    }
}
`;

const ChatAssistant = ({ companyId, companyName, onBack }) => {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [projectSearchQuery, setProjectSearchQuery] = useState('');
    const [chatHistory, setChatHistory] = useState([]);
    const [currentChatId, setCurrentChatId] = useState(null);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Enhanced chat history with project tracking
    const getChatHistoryTitle = (messages, projectName) => {
        if (messages.length <= 1) return 'New Chat';
        
        const firstUserMessage = messages.find(msg => msg.sender === 'user');
        if (firstUserMessage) {
            let title = firstUserMessage.text.substring(0, 35);
            if (firstUserMessage.text.length > 35) title += '...';
            return title;
        }
        
        return projectName ? `Chat about ${projectName}` : 'New Chat';
    };

    const formatChatTime = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = (now - date) / (1000 * 60 * 60);
        
        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
        if (diffInHours < 48) return 'Yesterday';
        if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
        return date.toLocaleDateString();
    };

    // Project data from API
    const [projects] = useState([
        {
            id: 1,
            code: 'ALLGIT006_4',
            name: 'Teams CMD',
            teamLead: 'Sanjay Agnihotri',
            status: 'Active',
            lastModified: '2024-08-05',
        },
        {
            id: 2,
            code: 'ALLGBPS007_1',
            name: 'Contractor Services',
            teamLead: 'Pratik Singh',
            status: 'In Progress',
            lastModified: '2024-08-03',
        },
        {
            id: 3,
            code: 'ALLGBPS008_1',
            name: 'Apple Child Safety',
            teamLead: 'Justine Lewis',
            status: 'Completed',
            lastModified: '2024-07-28',
        },
        {
            id: 4,
            code: 'ALLGBPS011_1',
            name: 'CSS Contact Center Outsourcing Managed Support for Global consumer',
            teamLead: 'Savitha Padmanabhan',
            status: 'Active',
            lastModified: '2024-08-01',
        },
        {
            id: 5,
            code: 'ALLGBPS011_10',
            name: 'Marketing Services',
            teamLead: 'Gabe Long',
            status: 'Planning',
            lastModified: '2024-08-04',
        },
        {
            id: 6,
            code: 'ALLGBPS011_11',
            name: 'PM support for Admin and Centro',
            teamLead: 'Savitha Padmanabhan',
            status: 'In Progress',
            lastModified: '2024-07-30',
        },
        {
            id: 7,
            code: 'ALLGBPS011_12',
            name: 'Allyis Guardian Contract',
            teamLead: 'Gaurav Vasdev',
            status: 'Active',
            lastModified: '2024-07-25',
        },
        {
            id: 8,
            code: 'ALLGBPS011_13',
            name: 'Amplify Modern Tool Stack Support - Titan Support',
            teamLead: 'Savitha Padmanabhan',
            status: 'Completed',
            lastModified: '2024-07-22',
        },
        {
            id: 9,
            code: 'ALLGBPS011_14',
            name: 'Amplify Protect: PM Services for Security, Privacy and Compliance',
            teamLead: 'Savitha Padmanabhan',
            status: 'In Progress',
            lastModified: '2024-07-20',
        },
        {
            id: 10,
            code: 'ALLGBPS011_15',
            name: 'Delivery Management Outsourced Services for Worldwide Learning',
            teamLead: 'Rajitha Myneni',
            status: 'Active',
            lastModified: '2024-07-18',
        },
        {
            id: 11,
            code: 'ALLGBPS011_16',
            name: 'AID Factory Project Management',
            teamLead: 'Rajitha Myneni',
            status: 'Planning',
            lastModified: '2024-07-15',
        },
        {
            id: 12,
            code: 'ALLGBPS011_17',
            name: 'Amplify Protect: PMO Services for Security, Privacy and Compliance initiatives',
            teamLead: 'Savitha Padmanabhan',
            status: 'Active',
            lastModified: '2024-07-12',
        },
        {
            id: 13,
            code: 'ALLGBPS011_2',
            name: 'Microsoft Movies and TV Managed Service',
            teamLead: 'Gaurav Vasdev',
            status: 'In Progress',
            lastModified: '2024-07-10',
        },
    ]);

    // Filter projects based on search query
    const filteredProjects = projects.filter(project =>
        project.code.toLowerCase().includes(projectSearchQuery.toLowerCase()) ||
        project.name.toLowerCase().includes(projectSearchQuery.toLowerCase()) ||
        project.teamLead.toLowerCase().includes(projectSearchQuery.toLowerCase())
    );

    useEffect(() => {
        // Add global styles for typing animation
        const styleSheet = document.createElement('style');
        styleSheet.type = 'text/css';
        styleSheet.innerText = globalStyles;
        document.head.appendChild(styleSheet);

        // Initialize with a new chat
        startNewChat();

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, [companyName]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const startNewChat = () => {
        const newChatId = Date.now().toString();
        const newChatTimestamp = Date.now();
        const welcomeMessage = {
            id: Date.now(),
            text: `Hello! I'm your AI assistant for ${companyName || 'this account'}. ${selectedProject ? `Currently working with project: ${selectedProject.name}` : 'You can select a project or ask me anything about the account.'} How can I help you today?`,
            sender: 'assistant',
            timestamp: new Date().toLocaleTimeString(),
        };
        
        setCurrentChatId(newChatId);
        setMessages([welcomeMessage]);
        setSelectedProject(null);
        
        // Add to chat history with enhanced metadata
        const newChatHistory = {
            id: newChatId,
            title: 'New Chat',
            projectName: null,
            projectCode: null,
            lastMessage: welcomeMessage.text.substring(0, 60) + '...',
            timestamp: newChatTimestamp,
            timeDisplay: formatChatTime(newChatTimestamp),
            messages: [welcomeMessage],
            messageCount: 1,
        };
        setChatHistory(prev => [newChatHistory, ...prev.slice(0, 19)]); // Keep only last 20 chats
    };

    const selectProject = (project) => {
        setSelectedProject(project);
        setIsProjectModalOpen(false);
        const projectMessage = {
            id: Date.now(),
            text: `I've selected project "${project.name}" (${project.code}). This project is led by ${project.teamLead}. How can I help you with this project?`,
            sender: 'assistant',
            timestamp: new Date().toLocaleTimeString(),
        };
        const updatedMessages = [...messages, projectMessage];
        setMessages(updatedMessages);
        
        // Update current chat in history with project info
        setChatHistory(prev => prev.map(chat => 
            chat.id === currentChatId 
                ? { 
                    ...chat, 
                    projectName: project.name,
                    projectCode: project.code,
                    messages: updatedMessages,
                    messageCount: updatedMessages.length,
                    timestamp: Date.now(),
                    timeDisplay: 'Just now',
                }
                : chat
        ));
    };

    const selectChatHistory = (chatHistoryItem) => {
        setCurrentChatId(chatHistoryItem.id);
        setMessages(chatHistoryItem.messages);
        
        // Find selected project from the chat if any
        const projectMessage = chatHistoryItem.messages.find(msg => 
            msg.text.includes('I\'ve selected project')
        );
        if (projectMessage) {
            const projectCode = projectMessage.text.match(/\((ALLG[^)]+)\)/);
            if (projectCode) {
                const project = projects.find(p => p.code === projectCode[1]);
                setSelectedProject(project);
            }
        } else {
            setSelectedProject(null);
        }
    };

    const clearChatHistory = () => {
        setChatHistory([]);
        startNewChat();
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        const userMessage = {
            id: Date.now(),
            text: inputMessage,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString(),
        };

        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        setInputMessage('');
        setIsLoading(true);
        setIsTyping(true);

        // Update chat history with enhanced metadata
        const updatedChatHistory = prev => prev.map(chat => 
            chat.id === currentChatId 
                ? { 
                    ...chat, 
                    title: getChatHistoryTitle(updatedMessages, selectedProject?.name),
                    lastMessage: userMessage.text.substring(0, 60) + (userMessage.text.length > 60 ? '...' : ''),
                    timestamp: Date.now(),
                    timeDisplay: 'Just now',
                    messages: updatedMessages,
                    messageCount: updatedMessages.length,
                }
                : chat
        );
        
        setChatHistory(updatedChatHistory);

        // Simulate AI response delay
        setTimeout(() => {
            setIsTyping(false);
            const assistantMessage = {
                id: Date.now() + 1,
                text: getAssistantResponse(inputMessage),
                sender: 'assistant',
                timestamp: new Date().toLocaleTimeString(),
            };
            const finalMessages = [...updatedMessages, assistantMessage];
            setMessages(finalMessages);
            setIsLoading(false);

            // Update chat history with assistant response
            setChatHistory(prev => prev.map(chat => 
                chat.id === currentChatId 
                    ? { 
                        ...chat, 
                        messages: finalMessages,
                        messageCount: finalMessages.length,
                        timestamp: Date.now(),
                        timeDisplay: 'Just now',
                    }
                    : chat
            ));
        }, 1000 + Math.random() * 2000);
    };

    const handleProjectSummary = () => {
        if (!selectedProject) {
            const message = "Please select a project from the sidebar first to generate a project summary.";
            const assistantMessage = {
                id: Date.now(),
                text: message,
                sender: 'assistant',
                timestamp: new Date().toLocaleTimeString(),
            };
            setMessages(prev => [...prev, assistantMessage]);
            return;
        }

        const summaryMessage = {
            id: Date.now(),
            text: `Generate project summary for ${selectedProject.name}`,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString(),
        };

        const updatedMessages = [...messages, summaryMessage];
        setMessages(updatedMessages);
        setIsLoading(true);
        setIsTyping(true);

        // Generate project summary response
        setTimeout(() => {
            setIsTyping(false);
            const summaryResponse = `📊 **Project Summary for ${selectedProject.name}** (${selectedProject.code})

🏢 **Project Details:**
• Team Lead: ${selectedProject.teamLead}
• Status: ${selectedProject.status}
• Last Modified: ${selectedProject.lastModified}

📈 **Key Metrics:**
• Total Budget: $125,000
• Expenses to Date: $78,500 (62.8%)
• R&D Eligible Expenses: $65,200
• Team Members: 8 people
• Completion: 75%

📝 **Recent Activities:**
• Technical documentation review completed
• Survey responses collected from 6/8 team members
• Financial summary generated and reviewed
• Compliance check passed

⚠️ **Action Items:**
• Complete remaining survey responses (2 pending)
• Finalize technical summary document
• Prepare for final project review
• Submit final expense claims

🎯 **Next Steps:**
• Team meeting scheduled for Aug 10, 2024
• Final deliverable submission by Aug 15, 2024
• Project closure documentation

Would you like me to elaborate on any specific aspect of this project?`;

            const assistantMessage = {
                id: Date.now() + 1,
                text: summaryResponse,
                sender: 'assistant',
                timestamp: new Date().toLocaleTimeString(),
            };
            
            const finalMessages = [...updatedMessages, assistantMessage];
            setMessages(finalMessages);
            setIsLoading(false);

            // Update chat history
            setChatHistory(prev => prev.map(chat => 
                chat.id === currentChatId 
                    ? { ...chat, messages: finalMessages }
                    : chat
            ));
        }, 2000);
    };

    const getAssistantResponse = (userInput) => {
        const input = userInput.toLowerCase();
        
        // Include selected project context in responses
        const projectContext = selectedProject 
            ? `\n\n*Note: Currently working with project "${selectedProject.name}" (${selectedProject.code})*`
            : '';
        
        if (input.includes('company') || input.includes('overview') || input.includes('show company')) {
            return `Here's an overview of ${companyName || 'this company'}: This account manages projects, tracks R&D activities, handles technical summaries, and maintains employee information. Key areas include project management, financial tracking, and compliance documentation. ${selectedProject ? `Your selected project "${selectedProject.name}" is currently ${selectedProject.status.toLowerCase()}.` : ''} What specific area would you like to explore?${projectContext}`;
        } else if (input.includes('project') || input.includes('recent project')) {
            return `I can help you with project-related information including:\n• Project status and timelines\n• Technical summaries and reviews\n• Budget allocations and expenses\n• Team assignments\n• Survey responses and interactions${selectedProject ? `\n\nFor your selected project "${selectedProject.name}":\n• Status: ${selectedProject.status}\n• Team Lead: ${selectedProject.teamLead}` : '\n\n💡 Tip: Select a project from the sidebar for project-specific assistance!'}\n\nWhich project aspect interests you most?${projectContext}`;
        } else if (input.includes('financial') || input.includes('budget') || input.includes('financial summary')) {
            return `Financial insights available:\n• Total project costs and R&D expenses\n• Budget vs actual spending analysis\n• QRE (Qualifying R&D Expenses) calculations\n• FTE and subcontractor cost breakdowns\n• Claims form status and final reviews${selectedProject ? `\n\nFor project "${selectedProject.name}":\n• Estimated budget allocation\n• Current expense tracking status\n• R&D eligible activities` : ''}\n\nWhat financial data would you like to review?${projectContext}`;
        } else if (input.includes('employee') || input.includes('team') || input.includes('employee count')) {
            return `I can provide employee and team information:\n• Employee directory and contact details\n• Team member assignments to projects\n• Role-based access and permissions\n• Salary and compensation details\n• Performance tracking${selectedProject ? `\n\nFor project "${selectedProject.name}":\n• Team Lead: ${selectedProject.teamLead}\n• Project team composition\n• Member responsibilities and roles` : ''}\n\nWhat team information do you need?${projectContext}`;
        } else if (input.includes('document') || input.includes('file')) {
            return `Document management features include:\n• Technical documentation storage\n• Survey forms and responses\n• Financial reports and claims\n• Compliance documents\n• Project deliverables${selectedProject ? `\n\nFor project "${selectedProject.name}":\n• Project-specific documentation\n• Technical summaries and reviews\n• Compliance materials` : ''}\n\nWhich documents are you looking for?${projectContext}`;
        } else if (input.includes('survey') || input.includes('interaction')) {
            return `Survey and interaction management:\n• Survey creation and distribution\n• Response tracking and analysis\n• Reminder management\n• Interaction logs\n• SPOC (Single Point of Contact) communications${selectedProject ? `\n\nFor project "${selectedProject.name}":\n• Project-specific survey responses\n• Team member interactions\n• Progress tracking surveys` : ''}\n\nHow can I help with surveys or interactions?${projectContext}`;
        } else if (input.includes('pending') || input.includes('task') || input.includes('status')) {
            return `Task and status tracking includes:\n• Project milestone progress\n• Technical review statuses\n• Financial summary completion\n• Survey response rates\n• Claims form submissions${selectedProject ? `\n\nFor project "${selectedProject.name}":\n• Current Status: ${selectedProject.status}\n• Last Modified: ${selectedProject.lastModified}\n• Upcoming milestones and deadlines` : ''}\n\nWhich status updates would you like to see?${projectContext}`;
        } else if (input.includes('help') || input.includes('what can you do')) {
            return `I'm your AI assistant for ${companyName || 'this account'}. I can help you with:\n\n🏢 **Company Overview**: Account details and highlights\n📊 **Projects**: Status, budgets, and team management\n💰 **Financials**: Costs, R&D expenses, and QRE calculations\n👥 **Team**: Employee info and assignments\n📄 **Documents**: File management and compliance\n📋 **Surveys**: Creation, tracking, and responses\n📈 **Reports**: Status updates and analytics\n\n💡 **Pro Tips:**\n• Select a project from the sidebar for project-specific help\n• Use the project summary button (📊) for detailed project insights\n• Browse chat history to revisit previous conversations\n\nJust ask me anything about these topics!${projectContext}`;
        } else if (input.includes('hi') || input.includes('hello') || input.includes('hey')) {
            return `Hello! Welcome to the ${companyName || 'company'} dashboard. I'm here to help you navigate and find information quickly. ${selectedProject ? `I see you've selected project "${selectedProject.name}" - great choice!` : 'You can select a project from the sidebar for project-specific assistance.'} What would you like to know?${projectContext}`;
        } else if (input.includes('thank') || input.includes('thanks')) {
            return `You're welcome! I'm always here to help you with ${companyName || 'this account'}. ${selectedProject ? `Feel free to ask me anything about "${selectedProject.name}" or` : 'Feel free to ask me anything you need assistance with.'} select another project anytime!${projectContext}`;
        } else {
            return `I understand you're asking about "${userInput}". ${selectedProject ? `In the context of project "${selectedProject.name}", I can help you explore:` : 'While I\'m continuously learning about your specific data, I can help you navigate through:'}\n\n• Company overview and highlights\n• Project management and status\n• Financial data and R&D expenses\n• Team and employee information\n• Document management\n• Survey and interaction tracking\n\n${selectedProject ? `For project-specific insights, try asking about:\n• "${selectedProject.name} status"\n• "Team members for ${selectedProject.code}"\n• "Budget for ${selectedProject.name}"\n• Or use the project summary button (📊)` : '💡 Select a project from the sidebar for more targeted assistance!'}\n\nCould you rephrase your question or be more specific about what you're looking for?${projectContext}`;
        }
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    const renderMessage = (message) => (
        <Box
            key={message.id}
            sx={{
                ...styles.messageWrapper,
                ...(message.sender === 'user' ? styles.userMessageWrapper : styles.assistantMessageWrapper),
            }}
        >
            <Avatar
                sx={{
                    ...styles.avatar,
                    ...(message.sender === 'user' ? styles.userAvatar : styles.assistantAvatar),
                }}
            >
                {message.sender === 'user' ? <Person /> : <SmartToy />}
            </Avatar>
            <Card
                sx={{
                    ...styles.messageCard,
                    ...(message.sender === 'user' ? styles.userMessage : styles.assistantMessage),
                }}
            >
                <Typography sx={styles.messageText}>
                    {message.text}
                </Typography>
                <Typography sx={styles.messageTime}>
                    {message.timestamp}
                </Typography>
            </Card>
        </Box>
    );

    const renderTypingIndicator = () => (
        <Box sx={{ ...styles.messageWrapper, ...styles.assistantMessageWrapper }}>
            <Avatar sx={{ ...styles.avatar, ...styles.assistantAvatar }}>
                <SmartToy />
            </Avatar>
            <Box sx={styles.typingIndicator}>
                <Typography variant="caption" sx={{ color: '#666' }}>
                    AI is typing
                </Typography>
                <Box sx={styles.typingDots}>
                    <Box sx={styles.typingDot} />
                    <Box sx={styles.typingDot} />
                    <Box sx={styles.typingDot} />
                </Box>
            </Box>
        </Box>
    );

    return (
        <Box sx={styles.mainContainer}>
            {/* ChatGPT-Style Sidebar */}
            <Box sx={styles.sidebar}>
                {/* Header */}
                <Box sx={styles.sidebarHeader}>
                    <Typography sx={styles.headerTitle}>
                        Chat Assistant
                    </Typography>
                    <Typography sx={styles.headerSubtitle}>
                        AI-powered assistance for {companyName}
                    </Typography>
                    
                    <Box sx={styles.actionButtons}>
                        <Button
                            sx={styles.backButton}
                            onClick={onBack}
                            startIcon={<ArrowBack />}
                        >
                            Back
                        </Button>
                        <Button
                            sx={styles.newChatButton}
                            onClick={startNewChat}
                            startIcon={<Add />}
                        >
                            New Chat
                        </Button>
                    </Box>
                </Box>

                {/* Project Selection */}
                <Box sx={styles.projectSection}>
                    <Typography sx={styles.sectionTitle}>
                        <FolderOpen fontSize="small" />
                        Project
                    </Typography>
                    <Box
                        sx={{
                            ...styles.projectSelector,
                            ...(selectedProject ? styles.selectedProject : {})
                        }}
                        onClick={() => setIsProjectModalOpen(true)}
                    >
                        <Typography sx={styles.projectSelectorText}>
                            {selectedProject ? (
                                <>
                                    <Assignment fontSize="small" />
                                    {selectedProject.code}
                                </>
                            ) : (
                                <>
                                    <Add fontSize="small" />
                                    Select Project
                                </>
                            )}
                        </Typography>
                        {selectedProject && (
                            <Typography sx={styles.projectName}>
                                {selectedProject.name}
                            </Typography>
                        )}
                    </Box>
                </Box>

                {/* Chat History */}
                <Box sx={styles.historySection}>
                    <Box sx={styles.historyHeader}>
                        <Typography sx={styles.historyTitle}>
                            <History fontSize="small" />
                            Recent Chats
                        </Typography>
                        {chatHistory.length > 0 && (
                            <Button
                                sx={styles.clearHistoryButton}
                                onClick={clearChatHistory}
                                size="small"
                            >
                                Clear
                            </Button>
                        )}
                    </Box>
                    
                    <Box sx={styles.historyList}>
                        {chatHistory.length > 0 ? (
                            chatHistory.slice(0, 15).map((chat) => (
                                <Box
                                    key={chat.id}
                                    sx={{
                                        ...styles.historyItem,
                                        ...(currentChatId === chat.id ? { className: 'active' } : {})
                                    }}
                                    className={currentChatId === chat.id ? 'active' : ''}
                                    onClick={() => selectChatHistory(chat)}
                                >
                                    <Typography sx={styles.historyItemTitle}>
                                        {chat.title}
                                    </Typography>
                                    {chat.projectName && (
                                        <Typography sx={styles.historyItemProject}>
                                            {chat.projectCode} • {chat.projectName.substring(0, 25)}
                                            {chat.projectName.length > 25 ? '...' : ''}
                                        </Typography>
                                    )}
                                    <Typography sx={styles.historyItemTime}>
                                        {chat.timeDisplay} • {chat.messageCount} messages
                                    </Typography>
                                </Box>
                            ))
                        ) : (
                            <Typography sx={{ 
                                textAlign: 'center', 
                                color: '#9aa0a6', 
                                fontSize: '12px',
                                fontStyle: 'italic',
                                padding: '20px 0'
                            }}>
                                No chat history yet
                            </Typography>
                        )}
                    </Box>
                </Box>
            </Box>

            {/* Project Selection Modal */}
            <Dialog
                open={isProjectModalOpen}
                onClose={() => setIsProjectModalOpen(false)}
                sx={styles.projectModal}
            >
                <Box sx={styles.projectModalHeader}>
                    <Typography sx={styles.projectModalTitle}>
                        Select Project
                    </Typography>
                    <IconButton
                        onClick={() => setIsProjectModalOpen(false)}
                        sx={{ color: '#5f6368' }}
                    >
                        <Close />
                    </IconButton>
                </Box>
                
                <DialogContent sx={styles.projectModalContent}>
                    <TextField
                        fullWidth
                        placeholder="Search by project code or name..."
                        value={projectSearchQuery}
                        onChange={(e) => setProjectSearchQuery(e.target.value)}
                        sx={styles.projectSearchField}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                        }}
                    />
                    
                    <Box sx={styles.projectGrid}>
                        <Grid container spacing={3}>
                            {filteredProjects.map((project) => (
                                <Grid item xs={12} sm={6} md={4} key={project.id}>
                                    <Card
                                        sx={{
                                            ...styles.projectCard,
                                            ...(selectedProject?.id === project.id ? { className: 'selected' } : {})
                                        }}
                                        className={selectedProject?.id === project.id ? 'selected' : ''}
                                        onClick={() => selectProject(project)}
                                    >
                                        <Typography sx={styles.projectCode}>
                                            {project.code}
                                        </Typography>
                                        <Typography sx={styles.projectCardName}>
                                            {project.name}
                                        </Typography>
                                        <Box sx={styles.projectDetails}>
                                            <Typography sx={styles.projectDetail}>
                                                <AccountCircle fontSize="inherit" />
                                                Lead: {project.teamLead}
                                            </Typography>
                                        </Box>
                                        <Box
                                            sx={{
                                                ...styles.projectStatus,
                                                ...(project.status === 'Active' ? styles.statusActive : 
                                                   project.status === 'In Progress' ? styles.statusProgress :
                                                   project.status === 'Completed' ? styles.statusCompleted :
                                                   styles.statusPlanning)
                                            }}
                                        >
                                            {project.status}
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </DialogContent>
            </Dialog>

            {/* Main Chat Area */}
            <Box sx={styles.chatArea}>
                {/* Chat Header */}
                <Box sx={styles.chatHeader}>
                    <Box sx={styles.chatHeaderLeft}>
                        {selectedProject ? (
                            <>
                                <Box sx={styles.projectDetailsHeader}>
                                    <Box sx={styles.projectIcon}>
                                        <Assignment fontSize="large" />
                                    </Box>
                                    <Box sx={styles.projectHeaderInfo}>
                                        <Typography sx={styles.projectTitle}>
                                            {selectedProject.name}
                                        </Typography>
                                        <Typography sx={styles.projectCode}>
                                            {selectedProject.code}
                                        </Typography>
                                    </Box>
                                </Box>
                                <Box sx={styles.projectMetrics}>
                                    <Box sx={styles.projectMetric}>
                                        <AccountCircle fontSize="small" />
                                        Team Lead: {selectedProject.teamLead}
                                    </Box>
                                    <Box sx={styles.projectMetric}>
                                        <CalendarToday fontSize="small" />
                                        Last Modified: {selectedProject.lastModified}
                                    </Box>
                                    <Box sx={styles.projectMetric}>
                                        <Assignment fontSize="small" />
                                        Status: {selectedProject.status}
                                    </Box>
                                </Box>
                            </>
                        ) : (
                            <>
                                <Typography sx={styles.projectTitle}>
                                    Welcome to {companyName || 'Company'} Assistant
                                </Typography>
                                <Typography sx={styles.projectCode}>
                                    {/* Select a project from the sidebar to get started with AI assistance */}
                                </Typography>
                            </>
                        )}
                    </Box>
                    
                    {selectedProject && (
                        <Box sx={styles.selectedProjectInfo}>
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, marginBottom: '4px', color: '#5f6368' }}>
                                Active Project:
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, marginBottom: '2px', color: '#202124' }}>
                                {selectedProject.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#5f6368' }}>
                                {selectedProject.code} • {selectedProject.teamLead}
                            </Typography>
                        </Box>
                    )}
                </Box>

                {/* Messages Container */}
                <Box sx={styles.messagesContainer}>
                    {/* Messages */}
                    {messages.map(renderMessage)}
                    
                    {/* Typing Indicator */}
                    {isTyping && renderTypingIndicator()}
                    
                    <div ref={messagesEndRef} />
                </Box>

                {/* Input Area */}
                <Box sx={styles.inputContainer}>
                    <Box sx={styles.inputWrapper}>
                        <TextField
                            ref={inputRef}
                            fullWidth
                            multiline
                            maxRows={4}
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder={selectedProject ? `Ask about ${selectedProject.name}...` : "Type your message here..."}
                            sx={styles.inputField}
                            disabled={isLoading}
                        />
                        
                        <Box sx={styles.inputActions}>
                            <Tooltip title="Attach File">
                                <IconButton sx={styles.actionButton} disabled>
                                    <AttachFile />
                                </IconButton>
                            </Tooltip>
                            
                            <Tooltip title="Voice Input">
                                <IconButton sx={styles.actionButton} disabled>
                                    <Mic />
                                </IconButton>
                            </Tooltip>
                            
                            <Tooltip title={selectedProject ? `Generate summary for ${selectedProject.name}` : "Select a project first"}>
                                <IconButton 
                                    sx={styles.projectSummaryButton}
                                    onClick={handleProjectSummary}
                                    disabled={!selectedProject || isLoading}
                                >
                                    <Summarize />
                                </IconButton>
                            </Tooltip>
                            
                            <Tooltip title="Send Message">
                                <IconButton
                                    onClick={handleSendMessage}
                                    sx={styles.sendButton}
                                    disabled={!inputMessage.trim() || isLoading}
                                >
                                    <Send />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default ChatAssistant;

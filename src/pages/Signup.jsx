import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import axios from "axios";

const Signup = ({ type }) => {
    const navigate = useNavigate();
const handleSignup = (data) => {
    console.log("Form Data:", data)

    if(type === "student"){

        axios.post("http://localhost:3000/stulog",data)
        .then((res)=>{
            console.log("Student")
            alert("Student Registered Successfully");
            navigate(loginPath);
        })
        .catch((err)=>{
            console.log(err);
        })

    }

    else if(type === "faculty"){

        axios.post("http://localhost:3000/faclog",data)
        .then((res)=>{
            alert("Faculty Registered Successfully");
            navigate(loginPath);
        })

    }

    else if(type === "admin"){

        axios.post("http://localhost:3000/admlog",data)
        .then((res)=>{
            alert("Admin Registered Successfully");
            navigate(loginPath);
        })

    }

};
    // const handleSignup = (data) => {
    //     alert(`${type.charAt(0).toUpperCase() + type.slice(1)} registered successfully!`);
    //     if (type === 'student') navigate('/studash');
    //     else if (type === 'faculty') navigate('/facdash');
    //     else if (type === 'admin') navigate('/admdash');
    // };

    const loginPath = type === 'student' ? '/student' : type === 'faculty' ? '/faculty' : '/admin';
    const title = `${type.charAt(0).toUpperCase() + type.slice(1)} Sign Up`;

    const getFields = () => {
        switch (type) {
            case 'student':
                return [
                    { id: 'name', label: 'Name' },
                    { id: 'regNo', label: 'Register Number' },
                    { id: 'dept', label: 'Department' },
                    { id: 'email', label: 'Email', type: 'email' },
                    { id: 'password', label: 'Password', type: 'password' },
                ];
            case 'faculty':
                return [
                    { id: 'name', label: 'Name' },
                    { id: 'dept', label: 'Department' },
                    { id: 'password', label: 'Password', type: 'password' },
                ];
            case 'admin':
                return [
                    { id: 'name', label: 'Name' },
                    { id: 'email', label: 'Email', type: 'email' },
                    { id: 'password', label: 'Password', type: 'password' },
                ];
            default:
                return [];
        }
    };

    return (
        <div style={{ background: '#f0f2f5', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <AuthForm
                title={title}
                fields={getFields()}
                buttonText="Create Account"
                buttonColor="primary"
                onSubmit={handleSignup}
                footerText="Already have an account?"
                footerLinkText="Login"
                footerLinkTo={loginPath}
            />
        </div>
    );
};

export default Signup;

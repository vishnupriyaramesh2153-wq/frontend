import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import axios from "axios";

const Login = ({ type }) => {
    const navigate = useNavigate();

    const handleLogin = (data) => {

        if (type === "student") {

            axios.post("http://localhost:3000/stulogin", data)
                .then((res) => {
                    if (res.data.status === "success") {
                        console.log(res.data.student);
                        localStorage.setItem("student", JSON.stringify(res.data.student));
                        alert("Student Login Success")
                        navigate("/studash")
                    }
                    else {
                        alert("Invalid Credentials")
                    }
                })

        }

        else if (type === "faculty") {

            axios.post("http://localhost:3000/faclogin", data)
                .then((res) => {
                    if (res.data.status === "success") {
                        alert("Faculty Login Success")
                        navigate("/facdash")
                    }
                    else {
                        alert("Invalid Credentials")
                    }
                })

        }

        else if (type === "admin") {

            axios.post("http://localhost:3000/admlogin", data)
                .then((res) => {
                    if (res.data.status === "success") {
                        alert("Admin Login Success")
                        navigate("/admdash")
                    }
                    else {
                        alert("Invalid Credentials")
                    }
                })

        }

    };





    // ✅ create function OUTSIDE JSX
    const getFields = () => {

        if (type === "student") {
            return [
                { id: 'email', label: 'Email', type: 'email' },
                { id: 'password', label: 'Password', type: 'password' }
            ]
        }

        else if (type === "faculty") {
            return [
                { id: 'name', label: 'Name' },
                { id: 'password', label: 'Password', type: 'password' }
            ]
        }

        else if (type === "admin") {
            return [
                { id: 'name', label: 'Name' },
                { id: 'password', label: 'Password', type: 'password' }
            ]
        }
    }

    const signupPath =
        type === 'student' ? '/stusign' : type === 'faculty' ? '/facsign' : '/adsign';

    const title = `${type.charAt(0).toUpperCase() + type.slice(1)} Login`;


    return (
        <div style={{ background: '#f0f2f5', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AuthForm
                title={title}
                fields={getFields()}



                buttonText="Login"
                buttonColor="primary"
                onSubmit={handleLogin}
                footerLinkTo={signupPath}
            />
        </div>
    );
};

export default Login;

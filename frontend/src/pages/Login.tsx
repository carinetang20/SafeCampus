import { FormEvent, useState} from "react";
import {useNavigate} from "react-router-dom";

const API_URL = "http://localhost:5000";

interface LoginResponse {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
        role: string;
    };
}
export default function Login(){
    const nagivate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error,setError] = useState("");
    const [loading,setLoading] = useState(false);


    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try{
            const response = await fetch(`${API_URL}/api/auth/login`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data: LoginResponse | {message?: string} = 
                await response.json();
            if (!response.ok){
                throw new Error(
                    "message" in data && data.message 
                    ? data.message 
                    : "Invalid email or password"
                );
            }
            if (!("token" in data)){
                throw new Error("Login response is missing a token");
            }
            //store authentication information
            localStorage.setItem("token",data.token);
            localStorage.setItem("user",JSON.stringify(data.user));

            //redirect according to role
            if (data.user.role === "ADMIN"){
                navigate("/dashboard");
            }else{
                navigate("/incidents");
            }
        }catch(error){
            setError(
                error instanceof Error
                ? error.message
                : "Something went wrong.Please try again"
            );
        }finally {
            setLoading(false);
        }
    };
    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h1>SafeCampus</h1>
                    <p>Campus Safety & Incident Management</p>
                </div>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">
                            Email
                        </label>
                        <input id="email" type="email" className="form-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label" htmlFor="password">
                            Password
                        </label>
                        <input id="password" type="password" className="form-input" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    {error && (
                        <p className="login-error">{error}</p>
                    )}
                    <button type="submit" className="btn btn-primary login-button" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}


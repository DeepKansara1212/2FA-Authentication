import { useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import LoginForm from "../components/LoginForm";

const Login = () => {
  const navigate = useNavigate();
  const { logIn } = useSession();

  const handleLoginSuccess = (userData) => {
    console.log("The logged in userData: ", userData);
    logIn(userData);

    // console.log("isMfaActive value:", userData.isMfaActive, typeof userData.isMfaActive);

    if(!userData.isMfaActive) {
      navigate("/setup-2fa")
    }
    else {
      navigate("/verify-2fa")
    }
  };

  return <LoginForm onLoginSuccess={handleLoginSuccess} />;
};

export default Login;

import { useNavigate } from "react-router-dom";
import TwoFASetup from "../components/TwoFASetup";

const Setup2Fa = () => {
  const navigate = useNavigate();
  const handleSetupComplete = () => {
    navigate("/verify-2fa");
  }

  return <TwoFASetup onSetupComplete={handleSetupComplete} />;
};

export default Setup2Fa;

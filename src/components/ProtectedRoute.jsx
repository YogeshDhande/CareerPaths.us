import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check for required data (email or whatever token you need)
    if (!location.state?.email) {
      navigate("/", { replace: true });
    }
  }, [location, navigate]);

  // Only render children if state is valid
  if (!location.state?.email) return null;

  return children;
};

export default ProtectedRoute;
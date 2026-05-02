import { Navigate } from "react-router-dom";

const GuestRoute = ({ children }) => {
  const session = localStorage.getItem("userSession");

  if (session) {
    const user = JSON.parse(session);
    return user.role === "admin" ? (
      <Navigate to="/dashboard" />
    ) : (
      <Navigate to="/homePage" />
    );
  }

  return children;
};

export default GuestRoute;

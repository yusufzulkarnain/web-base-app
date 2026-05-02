import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const session = localStorage.getItem("userSession");

  if (!session) {
    return <Navigate to="/login" />;
  }

  const user = JSON.parse(session);

  if (allowedRole && user.role !== allowedRole) {
    // Jika admin coba akses homePage atau user akses dashboard, lempar sesuai role
    return user.role === "admin" ? (
      <Navigate to="/dashboard" />
    ) : (
      <Navigate to="/home" />
    );
  }

  return children;
};

export default ProtectedRoute;

import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Check if token exists in localStorage or sessionStorage
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  if (!token) {
    // If not logged in, redirect to login page
    return <Navigate to="/login" replace />;
  }

  // If logged in, render the child components
  return children;
};

export default ProtectedRoute;

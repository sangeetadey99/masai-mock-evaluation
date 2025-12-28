import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./Login";
import Admin from "./Admin";
import ProtectedRoute from "./ProtectedRoute";

function RoutesComponent() {
  const [isAuth, SetISAuth] = useState(false);
  return (
    <Routes>
      <route path="/login" element={<Login SetISAuth={SetISAuth} />} />
      <route
        path="/admin"
        element={
          <ProtectedRoute isAuth={isAuth}>
            <Admin />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default RoutesComponent;

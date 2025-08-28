// Users.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import ProducteurDashboard from "./pages/ProducteurDashboard";
import UtilisateurDashboard from "./pages/UtilisateurDashboard";

export default function Users() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/producteur" element={<ProducteurDashboard />} />
      <Route path="/utilisateur" element={<UtilisateurDashboard />} />
    </Routes>
  );
}
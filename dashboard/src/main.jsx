import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";

// Get login data from URL
const params = new URLSearchParams(window.location.search);

const token = params.get("token");
const name = params.get("name");
const email = params.get("email");

// Save user data in Dashboard localStorage
if (token) {
  localStorage.setItem("token", token);
}

if (name && email) {
  localStorage.setItem(
    "user",
    JSON.stringify({
      name,
      email,
    })
  );
}

// Remove token/name/email from URL
if (token || name || email) {
  window.history.replaceState({}, document.title, "/");
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
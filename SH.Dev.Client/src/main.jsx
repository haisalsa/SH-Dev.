import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "./index.css";
import "./theme.css";
import "./index.css";
import "./theme.css";
import "./portfolio.css";
import "./admin.css";

import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider";
import ThemeProvider from "./context/ThemeProvider";
import PageTitle from "./components/PageTitle";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <BrowserRouter>
        <ThemeProvider>
            <AuthProvider>

                <PageTitle />
                <App />

            </AuthProvider>
        </ThemeProvider>
    </BrowserRouter>
</StrictMode>
);
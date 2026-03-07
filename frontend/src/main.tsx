import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AppProvider } from "./context/AppContext.tsx";
import "leaflet/dist/leaflet.css";
import { SocketProvider } from "./context/SocketContext.tsx";

export const restaurantService = "http://restaurant:5001";

export  const authService = "http://auth:5000";
export const realtimeService = "http://realtime:5004";
export const riderService = "http://rider:5005";
export const adminService = "http://admin:5006";
export const utilsService = "http://utils:5002";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="63824441298-qm9eqk4gebl5q19ebiba1fdqgi4btrd3.apps.googleusercontent.com">
      <AppProvider>
        <SocketProvider>
          <App />
        </SocketProvider>
      </AppProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);

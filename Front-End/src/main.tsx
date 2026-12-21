
import ReactDOM from "react-dom/client";
import './index.css'
import LoginPage from './Pages/LoginPage/LoginPage'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode >
//     <div className='w-screen h-screen flex'>
//       <LoginPage/>
//     </div>
//   </StrictMode>,
// )

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import HomePage from "./Pages/HomePage/HomePage";
import ChatbotPage from "./Pages/ChatbotPage/ChatbotPage";
import DrivePage from "./Pages/DrivePage/DrivePage";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ChatbotProvider } from "./Contexts/ChatbotContext/ChatbotContext";
import RootLayout from "./Pages/RootLayout/RootLayout";
import AdminPanelPage from "./Pages/AdminPanelPage/AdminPanelPage";
import { SettingsProvider } from "./Contexts/SettingsCotext/SettingsContext";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <LoginPage />,
      },
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "/chatbot/:chatId",
        element: <ChatbotProvider><ChatbotPage /></ChatbotProvider>
      },
      {
        path: "/drive",
        element: <DrivePage />
      },
      {
        path: "/adminPanel",
        element: <SettingsProvider><AdminPanelPage /></SettingsProvider>
      }
    ]
  }
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <GoogleOAuthProvider clientId="497241523710-ngkvvfpaf0lcvmn75r615ufgbfv8i1ug.apps.googleusercontent.com">
    <RouterProvider router={router} />,
  </GoogleOAuthProvider>
);

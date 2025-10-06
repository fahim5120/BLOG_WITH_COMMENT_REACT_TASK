import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";



const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/post/:id", element: <BlogPost /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    
        <RouterProvider router={router} >
          <App/>
        </RouterProvider>
  </React.StrictMode>
);

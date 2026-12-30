import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";

import Home from "./pages/Home";
import Auth from "./pages/Auth";

export const ServerUrl = "http://localhost:8000";

function App() {
  useEffect(() => {
    const getUser = async () => {
      try {
        const result = await axios.get(
          ServerUrl + "/api/user/current-user",
          { withCredentials: true }
        );

        console.log(result.data);

      } catch (error) {
         console.log("Status:", error.response?.status);
         console.log("Backend Error:", error.response?.data);
         console.log("Error Message:", error.message);
      }
    };

    getUser();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  );
}

export default App;
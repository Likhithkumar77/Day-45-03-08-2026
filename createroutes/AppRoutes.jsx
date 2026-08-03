import { Routes, Route } from "react-router-dom";

import Dashboard from "../createroutes/Dashboard";
import Profile from "../createroutes/Profile";
import Settings from "../createroutes/Settings";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default AppRoutes;
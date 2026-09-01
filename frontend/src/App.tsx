import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/dashboard";
import Incidents from "./pages/Incidents";
import Profile from "./pages/Profile";

function App(){
  return (
    <BrowserRouter>
    <Routes>
      {/* Login */}
      <Route path="/login" element={<Login/>}/>

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard/>}/>

      {/* Incidents / hazards */}

      <Route path="/incidents" element={<Incidents/>}/>

      {/* Profile */}
      <Route path="/profile" element={<Profile/>}/>

      {/* Default page */}
      <Route path="/" element={<Navigate to="/login" replace/>}/>

      {/* Unknown rule */}
      <Route path="*" element={<Navigate to="/login" replace/>}/>


      </Routes>
      </BrowserRouter>
  );
}

export default App;
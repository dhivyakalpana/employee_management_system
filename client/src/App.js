import React from "react"
import { BrowserRouter , Routes , Route , Navigate } from "react-router-dom"
import Login from "./pages/login"
import Attendance from "./pages/Attendance"
import Dashboard from "./pages/Dashboard"
import Employees from "./pages/Employees"
import EmployeeForm from "./pages/EmployeeForm"
import performance from "./pages/login"
import Navbar from "../components/Navbar"


function PrivateRoute({children}) {
    const token = localStorage.getItem(' token ');
    return token ? children : <Navigate to = "/login" />;

}

export default function App() {
    return (
        <BrowserRouter>
          <Navbar/>
          <div style = {{ padding : 20}}>
            <Routes>
                <Route path = "/login" element = { <Login />} />
                <Route path = "/" element = { <PrivateRoute><Dashboard/></PrivateRoute>} />
                <Route path = "/employees" element = { <PrivateRoute><Employees/></PrivateRoute>} />
                <Route path = "/employees/new" element = { <PrivateRoute><EmployeeForm/></PrivateRoute>} />
                <Route path = "/attendance" element = { <PrivateRoute><Attendance /></PrivateRoute>} />
                <Route path = "/performance" element = { <PrivateRoute><Performance/></PrivateRoute>} />
            </Routes>
          </div>
        </BrowserRouter>
    );
}

import React from "react"
import { Link , useNavigate } from "react-router-dom"

export default function Navbar() {
    const Navigate = useNavigate();

    const logOut = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        Navigate('/login');
    }

    return (
        <nav>
            <Link to="/">Dashboard</Link> | <Link to = "/employees">Employees</Link> | <Link to = "/attendance">Attendance</Link> | <Link to = "/performance">Performance</Link>
            <button style = {{ float : 'right'}}>Logout</button>
        </nav>
    )
}
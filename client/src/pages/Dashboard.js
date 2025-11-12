import React from "react"

export default function Dashboard() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <div>
            <h1>Welcome , { user.name || 'User' }</h1>
            <p>Employee Management System - quick links on the left.</p>
        </div>
    )
}
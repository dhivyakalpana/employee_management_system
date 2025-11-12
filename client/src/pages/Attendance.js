import React , { useState } from "react"
import api from "../api/axios"

export default function Attendance() {

    const [employeeId , setEmployeeId] = useState(' ');
    const [action , setAction] = useState('checkIn');

    const submit = async () => {
        try {
            const date = new Date();
            const payload = { employeeId };
            if (action === "checkIn") {
                payload.checkIn = date ;
            }
            else {
                payload.checkOut = date;
            }
            const res = await api.post('/attendance', payload);
            alert('Attendance saved : ' + (res.data.status || 'saved'));
        }

        catch(err){
            console.error(err);
            alert('Failed');
        }
    };

    return (
        <div>
            <h2>Attendance</h2>
            <input placeholder = "Employee Id " value = { employeeId } onChange = { e => setEmployeeId (e.target.value)}/>
            <select value = {action}  onChange = { (e) => setAction (e.target.value )}>
                <option value = "checkIn">Check- in</option>
                <option value = "checkout">Check-out</option>
            </select>

            <button onClick = { submit }>
                Submit
            </button>
        </div>
    )

}
import React , { useState } from "react"
import api from "../api/axios"

export default function Performance(){

    const [employeeId , setEmployeeId ] = useState (' ');
    const [score , setScore ] = useState (' ');
    const [rating, setRating ] = useState ('B');
    const [feedback , setFeedback] = useState(' ');

    const submit = async (e) => {
        e.preventDefault();

        try {
            await api.post('/performance' , {employeeId , score : Number (score) , rating , feedback , reviewer : JSON.parse(localStorage.getItem('user') || '{}').name});
            alert ('Performance saved');
        }
        catch(err) {
            console.error (err);
            alert('Failed');
        }
    }


    return (
        <div>
            <h2>Performance</h2>
            <form onSubmit = { submit }>
                <div>
                    <input placeholder = "Employee ID" value = { employeeId }  onChange = { e => setEmployeeId (e.target.value)}/>
                </div>

                <div>
                    <input placeholder = "Score" value = { score } onChange = { e => setScore (e.target.value ) }/>
                </div>

                <div>
                    <label>Rating</label>
                    <select value = { rating } onChange = { e => setRating(e.target.value)}>
                        <option>A</option>
                        <option>B</option>
                        <option>C</option>
                        <option>D</option>
                    </select>
                </div>

                <div>
                    <textarea placeholder = "Feedback" value = { feedback } onChange = { e => setFeedback(e.target.value)}/>
                </div>

                <button type = "submit">Save</button>

            </form>
        </div>
    )

}
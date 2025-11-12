import React , { useState } from "react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

export default function EmlpoyeeForm() {
    const [form , setForm] = useState ({ employeeId : '' , name : '' , department : '' , designation : '' , email : '' , phone : ''});
    const navigate = useNavigate ();

    const submit = async (event) => {
        event.preventDefault();

        try {
            await api.post ('/employees' , form);
            alert ('Employee created');
            navigate('/employees');
        }

        catch(err){
            console.error(err);
            alert(err.response?.data?.msg || 'Failed');
        }
    }



    return (
        <div>
            <h2>Add Employee</h2>
            <form>
                <div>
                    <input placeholder = "Employee ID" value = {form.employeeId} onChange = {e => setForm ({...form , employeeId : e.target.value })}/>
                </div>

                <div>
                    <input placeholder = "Name" value = {form.name} onChange = {(e) =>setForm({...form, name :e.target.value})}/>
                </div>


                <div>
                    <input placeholder = "Department" value = {form.department} onChange = { (e) => setForm({ ...form , department : e.target.value })} />
                </div>


                <div>
                    <input placeholder = "Designation"  value = { form.designation } onChange = {(e) => setForm ({ ...form , designation : e.target.value }) }/>
                </div>

                <div>
                    <input placeholder = "Email" value = { form.email }  onChange = { (e) => setForm ({ ...form , email : e.target.value })}/>
                </div>

                <div>
                    <input placeholder = "Phone" value = { form.phone } onChange = { (e) => setForm ({...form , phone : e.target.value })}/>
                </div>
            </form>
        </div>
    )
}
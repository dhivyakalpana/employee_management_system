import React , { useState, useEffect } from "react"
import api from "../api/axios"
import { Link } from "react-router-dom"

export default function Employees() {
    const [emps , setEmps ] = useState ([]);
    const [loading , setLoading ] = useState(true);

    const fetch = async () => {
        try {
            const res = await api.get("/employees");
            setEmps(res.data);
        }

        catch(err){
            console.error (err);
            alert('Failed');
        }

        setLoading(false);
    };

    useEffect (() => { fetch() ;} , []);

    

    return (
        <div>
            <h2>Employees <Link to="/employees/new">Add</Link></h2>
            {loading ? <div>Loading ... </div> :
               <table border = "1" cellPadding = "6">
                <thead>
                    <tr>
                        <th>
                            ID
                        </th>
                        <th>
                            Name
                        </th>
                        <th>
                            Dept
                        </th>
                        <th>
                            Designation
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {emps.map(e => <tr key = {e._id}>
                        <td>{e.employeeId}</td>
                        <td>{e.name}</td>
                        <td>{e.department}</td>
                        <td>{e.designation}</td>
                    </tr>)}
                </tbody>
                </table>

              
                
                }


            </div>
    )


    
}
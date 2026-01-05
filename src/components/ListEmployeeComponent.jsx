import React, {useState,useEffect} from 'react'
import {getEmployee} from "../services/EmployeeService"
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {
    const [employee,setEmployee] = useState([0]);
    const navigator = useNavigate();

    useEffect(
        ()=>{
            getEmployee().then((response)=>setEmployee(response.data))
            .catch(
                (error)=>{
                    console.error(error);
                }
            )
        }
    )

    function addNewEmployee(){
        return navigator('/add-employee');
    }

  return (
    <div className='container'>
    <h1 className='text-center'>List of Employees</h1>

    <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>

    <table className='table table-striped table-bordered'>
        <thead className='thead-light'>
            <tr>
                <th>Id</th>
                <th>firstname</th>
                <th>lastname</th>
                <th>email</th>
            </tr>
        </thead>
        <tbody>
         {
            employee.map((employee) =>
                <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.firstName}</td>
                    <td>{employee.lastName}</td>
                    <td>{employee.email}</td>
                </tr>
            )
         }
        </tbody>
    </table>
    </div>
  )
}

export default ListEmployeeComponent
import { use, useState } from 'react'
import { createEmployee } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const EmployeeComponent = () => {
  const[firstName,setFirstName] = useState("");
  const[lastName,setLastName] = useState("");
  const[email,setEmail] = useState(""); 

  const navigator = useNavigate();

  function handleSubmit(e)
  {
    e.preventDefault();
    const employee = {firstName,lastName,email};
    console.log(employee);
    createEmployee(employee);
    navigator("/employees");

  }




  return (
    <div className='container'> 
      <div className='row mt-5'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
          <h1>Add Employee</h1>
          <div className='card-body'>
            <form action="">
              <div className='form-group mb-2'>
                <label htmlFor="firstName">FirstName</label>
                <input type="text" 
                placeholder='Enter your first name'
                 name='firstName'
                 value={firstName}
                 className='form-control'
                 onChange={(e) => setFirstName(e.target.value)} />
              </div>
              <div className='form-group mb-2'>
                <label htmlFor="lastName">lastName</label>
                <input type="text" 
                placeholder='Enter your last name'
                 name='lastName'
                 value={lastName}
                 className='form-control'
                 onChange={(e) => setLastName(e.target.value)} />
              </div>
               <div className='form-group mb-2'>
                <label htmlFor="email">Email</label>
                <input type="text" 
                placeholder='Enter your email'
                 name='email'
                 value={email}
                 className='form-control'
                 onChange={(e) => setEmail(e.target.value)} />
                <small class="form-text text-muted">We'll never share your email with anyone else.</small>
              </div>
              <button className='btn btn-success' onClick={handleSubmit}>Submit</button>
            </form>
          </div>
        </div>

      </div>
    </div>
  )
}

export default EmployeeComponent
import { use, useState } from 'react'
import { createEmployee } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const EmployeeComponent = () => {
  const[firstName,setFirstName] = useState("");
  const[lastName,setLastName] = useState("");
  const[email,setEmail] = useState(""); 
  const navigator = useNavigate();

  const[error,setError] = useState({
    firstName: "",
    lastName:"",
    email:""

  });

  function validateForm()
  {
    let valid = true;
    let errorCopy = {... error};

    if(!(firstName.trim()))
    {
      valid = false;
      errorCopy.firstName = "first name is required";
    }
     if(!(lastName.trim()))
    {
      valid = false;
      errorCopy.lastName = "last name is required";
    }
     if(!(email.trim()))
    {
      valid = false;
      errorCopy.email = "email name is required";
    }

    setError(errorCopy);
    return valid;
  }


  function handleSubmit(e)
  {
    e.preventDefault();

    if(validateForm())
    {
    const employee = {firstName,lastName,email};
    console.log(employee);
    createEmployee(employee);
    navigator("/employees");
    }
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
                 className={`form-control ${error.firstName ? 'is-invalid':''}`}
                 onChange={(e) => setFirstName(e.target.value)} />
                 {error.firstName && <div className='invalid-feedback'>{error.firstName}</div>}
              </div>
              <div className='form-group mb-2'>
                <label htmlFor="lastName">lastName</label>
                <input type="text" 
                placeholder='Enter your last name'
                 name='lastName'
                 value={lastName}
                 className={`form-control ${error.lastName ?'is-invalid':' '}`}
                 onChange={(e) => setLastName(e.target.value)} />
                 {error.lastName && <div className='invalid-feedback'>{error.lastName}</div>}
              </div>
               <div className='form-group mb-2'>
                <label htmlFor="email">Email</label>
                <input type="text" 
                placeholder='Enter your email'
                 name='email'
                 value={email}
                 className={`form-control ${error.lastName ?'is-invalid':' '}`}
                 onChange={(e) => setEmail(e.target.value)} />
                  {error.email && <div className='invalid-feedback'>{error.email}</div>}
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
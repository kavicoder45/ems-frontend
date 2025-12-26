import React from 'react'

const ListEmployeeComponent = () => {
    const dummyData = [
        {
            "id" : 1,
            "firstname":"kavi",
            "lastname":"arasan",
            "email":"kaviarasan@gmail.com"
        },
         {
            "id" : 2,
            "firstname":"Anandha",
            "lastname":"Kumar",
            "email":"Kumar@gmail.com"
        },
         {
            "id" : 3,
            "firstname":"Vicky",
            "lastname":"Venkat",
            "email":"venkat@gmail.com"
        }
    ]
  return (
    <div className='container'>
    <h1 className='text-center'>List of Employees</h1>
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
            dummyData.map((employee) =>
                <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.firstname}</td>
                    <td>{employee.lastname}</td>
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
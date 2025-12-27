import React from "react";
import axios from "axios"


const EMPLOYEE_BASE_REST_API = "http://localhost:8080/api/employees";


export const getEmployee =()=>{
    return axios.get(EMPLOYEE_BASE_REST_API);
}
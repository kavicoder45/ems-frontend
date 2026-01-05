import React from "react";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import HeaderComponent from "./components/HeaderComponent";
import './App.css';
import FooterComponent from "./components/FooterComponent";
import {BrowserRouter,Route,Routes} from "react-router-dom"
import EmployeeComponent from "./components/EmployeeComponent";


function App()
{
  return(
    <>
    <BrowserRouter>
    <HeaderComponent />
    <Routes>
      {/* https://localhost:8080/ */}
      <Route path='/' element={<ListEmployeeComponent />}></Route>
      {/* https://localhost:8080/employees */}
      <Route path= '/employees' element={<ListEmployeeComponent />}></Route>
      <Route path="/add-employee" element={<EmployeeComponent />}></Route>
    </Routes>
    <FooterComponent />
    </BrowserRouter>
    </>
  )
}

export default App;
import React from "react";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import HeaderComponent from "./components/HeaderComponent";
import './App.css';
import FooterComponent from "./components/FooterComponent";


function App()
{
  return(
    <>
    <FooterComponent />
    <HeaderComponent />
    <ListEmployeeComponent />
    </>
  )
}

export default App;
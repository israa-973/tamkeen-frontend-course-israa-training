import {  Routes, Route } from "react-router";
import HomePage from "./Home/HomePage";
import MainLayout from "./Layouts/MainLayout";
import LoginLayout from "./Layouts/LoginLayout";
import Register from "./User/Register";

function App() {

  return (
    <>
      
    <Routes>
      <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
      <Route path="/user/register" element={<LoginLayout><Register /></LoginLayout>} />
    </Routes>
    </>
  )
}

export default App

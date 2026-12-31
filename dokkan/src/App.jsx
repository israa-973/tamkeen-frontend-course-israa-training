import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import StoresPage from "./pages/StoresPage";
import StorePage from "./pages/StorePage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound"
import MainLayout from "./layouts/MainLayout";


function App() {
  
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/stores" element={<StoresPage />} />
        <Route path="/stores/:slug" element={<StorePage />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;

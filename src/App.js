import './App.css';
import { Routes, Route, } from "react-router-dom";
import Login from './pages/login/Login';
import Home from './pages/home/Home';
// const MonthlyTarget = lazy(() => import("./components/MonthlyTarget"));


function App() {
  return (
    <>
    <Routes>
      <Route path="/login" element = {<Login/>}></Route>
      <Route path="/" element = {<Home/>}></Route>
    </Routes>
    </>
  );
}

export default App;

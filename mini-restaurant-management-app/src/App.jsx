import { Routes, Route, Navigate} from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "./components/AuthContext"
import Login from "./components/Login"
import Dashboard from "./components/Dashboard"

export default function App() {
  const {isAuth} = useContext(AuthContext)
 
  return (
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route 
        path="/dashbord" 
        element={isAuth ? <Dashboard /> : <navigate to="/" />}
        />
      </Routes>
  );
}



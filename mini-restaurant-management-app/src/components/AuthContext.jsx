import {createContext, useState} from "react";

export const AuthContext = createContext();

export default function AuthContextProvider({children}){
    const[isAuth, setISAuth] = useState(false);
    const [role, setRole] = useState("");

    const login = (email, password) => {
        if(email === "admin@gmail.com" && password === "admin1234"){
            setISAuth(true);
            setRole("admin");
            return true
        }
          if(email === "customer@gmail.com" && password === "customer1234"){
            setISAuth(true);
            setRole("customer");
            return true
        }
        alert("Invalid Credentials");
        return false;
    };
    return(
        <AuthContext.Provider value={{isAuth, role, login}}>
            {children}
        </AuthContext.Provider>    
    );
}
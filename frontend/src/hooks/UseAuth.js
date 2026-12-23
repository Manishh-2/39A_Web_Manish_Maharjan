import { useContext  } from "react";
import { AuthContext } from "../context/AuthContext.js";

export function useAuth(){
    const context = useContext(AuthContext);

    if(!context){
        throw new Error("useAuth Must be used inside AuthProvider");
    }

    return context;
}
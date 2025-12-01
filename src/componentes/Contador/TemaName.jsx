
import React, { useContext } from "react";
import TemaContext from "../../contextos/TemaContext";

const TemaName = (props) => {
    
const tema = useContext(TemaContext);
    
    return (
        
        <p>{tema.nombre}</p>
    );
}
export default TemaName;
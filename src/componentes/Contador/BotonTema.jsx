import React, { useContext } from "react";
import TemaContext from "../../contextos/TemaContext";


const BotonTema = (props) => {
    
const tema = useContext(TemaContext);
    
    return (
        
        <button style={{ background: tema.background, color: tema.foregorund}}>
            {props.etiqueta}
        </button>
    );
}
export default BotonTema;
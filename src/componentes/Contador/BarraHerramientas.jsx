import BotonTema from "./BotonTema";

const BarraHerramientas = () => {
    return (
        <div>
           <BotonTema etiqueta="Archivo"/>
           <BotonTema etiqueta="Editar"/>
           <BotonTema etiqueta="Terminal"/>
        </div>
    );
}

export default BarraHerramientas;
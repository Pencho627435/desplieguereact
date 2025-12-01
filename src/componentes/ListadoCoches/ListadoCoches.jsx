import Coche from "../Contador/Coche";
import './ListadoCoches.css'


const ListadoCohes = (props) => {

function crearCoche(miCoche) {
    return <Coche key ={miCoche.matricula} coche={miCoche}/>
}

    return (
        <table>
            <thead>
                <tr>
                    <th>Modelo</th>
                    <th>Matrícula</th>
                    <th>Color</th>
                    <th>Nº Puertas</th>
                </tr>

            </thead>
            <tbody>
                {props.todosLosCoches.map(crearCoche)}
            </tbody>
        </table>

    )

};

export default ListadoCohes;
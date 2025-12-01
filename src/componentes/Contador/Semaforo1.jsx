import { useState } from 'react';

function Semaforo1(props) {
    
     const [contadorRojo, setContador] = useState(props.contador);
      const [contadorVerde, setContadorVerde] = useState(props.contador);
      const [contadorAmarillo, setContadorAmarillo] = useState(props.contador);

      const [clickstotales, setClicksTotales] = useState(0);

      const porcentajeClicksRojo = clickstotales > 0 ? Math.round((contadorRojo/clickstotales)*100) : 0
      const porcentajeClicksVerde = clickstotales > 0 ? Math.round((contadorVerde/clickstotales)*100) : 0
      const porcentajeClicksAmarillo = clickstotales > 0 ? Math.round((contadorAmarillo/clickstotales)*100) : 0


    
     function incrementarContadorRojo() {
        setContador(contadorRojo + 1);
        setClicksTotales(clickstotales + 1);

    }
    function incrementarContadorVerde() {
        setContadorVerde(contadorVerde + 1);
        setClicksTotales(clickstotales + 1);

    }

    function incrementarContadorAmarillo() {
        setContadorAmarillo(contadorAmarillo + 1);
        setClicksTotales(clickstotales + 1);

    }




    return (
        <div>
            <button onClick={incrementarContadorRojo} className='rojo'> Rojo </button>
            <button onClick={incrementarContadorAmarillo} className='amarillo'> Amarillo </button>
            <button onClick={incrementarContadorVerde} className='verde'> verde </button>
            
            <p>Contador rojo : {contadorRojo}</p>
            <p>Contador amarillo : {contadorAmarillo}</p>
            <p>Contador verde : {contadorVerde}</p>
            <p>Pulsaciones Totales : {clickstotales}</p>
            <p>Rojo: {porcentajeClicksRojo}%</p>
            <p>Amarillo: {porcentajeClicksAmarillo}%</p>
            <p>Verde: {porcentajeClicksVerde}%</p>
            

        </div>
    );
}
export default Semaforo1;
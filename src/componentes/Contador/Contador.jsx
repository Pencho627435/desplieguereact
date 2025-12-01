import { useState } from 'react';

function Contador(props) {

    const [contador, setContador] = useState(props.contador);

    const [clicks, setClicks] = useState([]);

    const [clickstotales, setClicksTotales] = useState(0);

    const esnumeroParr = esnumeroPar();

    const clicksIncrementar = clicks.filter((click) => click === "i").length;

    const clicksDecrementar = clicks.filter((click) => click === "d").length;

    const clicksResetear = clicks.filter((click) => click === "r").length;

    const porcentajeClicksIncremento = clickstotales > 0 ? Math.round((clicksIncrementar/clickstotales)*100) : 0
    const porcentajeClicksDecrementar = clickstotales > 0 ? Math.round((clicksDecrementar/clickstotales)*100) : 0
    const porcentajeClicksResetear = clickstotales > 0 ? Math.round((clicksResetear/clickstotales)*100) : 0

    function decrementarContador() {
        setContador(contador - 1);
        setClicks([...clicks, "d"]);
        setClicksTotales(clickstotales + 1);

    }

    

    function incrementarContador() {
        setContador(contador + 1);
        
        setClicks([...clicks, "i"]);
        setClicksTotales(clickstotales + 1);

    }

    function resetearValorInicial() {
        setContador(props.contador);
         setClicks([...clicks, "r"]);
         setClicksTotales(clickstotales + 1);
    }

    function esnumeroPar() {

        if (contador % 2 === 0) {
            return "es par";
        } else {
            return "es impar";
        }

    }




    return (
        <div>
            <p>{contador}</p> 
            <p>{esnumeroParr}</p>
            <p>{clicks}</p>
            <p>{clicksIncrementar}</p>
            <p>{clicksDecrementar}</p>
            <p>{clicksResetear}</p>
            <p>Total de clicks: {clickstotales}</p>
            <p>porcentaje incremento: {porcentajeClicksIncremento} % </p>
            <p>porcentaje decremecremento: {porcentajeClicksDecrementar} % </p>
            <p>porcentaje reseteo: {porcentajeClicksResetear} % </p>
            <button onClick={decrementarContador}> Decrementar </button>
            <button onClick={incrementarContador}> Incrementar </button>
            <button onClick={resetearValorInicial}> Restear </button>
        </div>
    );
}
export default Contador;
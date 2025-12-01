import { useReducer, useState } from 'react';
const acciones ={incrementar: 'incrementarContador',
                    decrementar: 'decrementarContador',
                    resetear: 'resetearValorInicial'}

function ContadorR(props) {

    

    const [state, setState] = useReducer(reducer, {
        contador: props.contador,
        clicks: [],
    })

    



    const clickstotales = state.clicks.length;

    const esnumeroParr = esnumeroPar();

    const clicksIncrementar = state.clicks.filter((click) => click === "i").length;

    const clicksDecrementar = state.clicks.filter((click) => click === "d").length;

    const clicksResetear = state.clicks.filter((click) => click === "r").length;

    const porcentajeClicksIncremento = clickstotales > 0 ? Math.round((clicksIncrementar / clickstotales) * 100) : 0
    const porcentajeClicksDecrementar = clickstotales > 0 ? Math.round((clicksDecrementar / clickstotales) * 100) : 0
    const porcentajeClicksResetear = clickstotales > 0 ? Math.round((clicksResetear / clickstotales) * 100) : 0

    

    function decrementarContador() {
        setState({type: acciones.decrementar});
    }

    

    function incrementarContador() {
    setState({type: acciones.incrementar});

    }

    function resetearValorInicial() {
        setState({type: acciones.resetear});
    }

   
        
    function esnumeroPar() {

        if (state.contador % 2 === 0) {
            return "es par";
        } else {
            return "es impar";
        }


    } function reducer(state, action) {
        switch (action.type) {
            case acciones.incrementar:
                {
                    return {
                        contador: state.contador + 1,
                        clicks: [...state.clicks, "i"]
                    };
                }

            case acciones.decrementar:
                {
                    return {
                        contador: state.contador - 1,
                        clicks: [...state.clicks, "d"]
                    };
                }
            case acciones.resetear:
                {
                    return {
                        contador: props.contador,
                        clicks: [...state.clicks, "r"]
                    };
                }
        }

    }






    return (
        <div>
            <p>Contador useReducer</p>
            <p>{state.contador}</p>
            <p>{esnumeroParr}</p>
            <p>{state.clicks}</p>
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
export default ContadorR;
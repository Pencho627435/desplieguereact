import { useReducer, useState } from 'react';
const acciones = {
    incrementarRojo: 'incrementarContadorRojo',
    incrementarVerde: 'incrementarContadorVerde',
    incrementarAmarillo: 'incrementarContadorAmarillo'
}

function SemaforoR(props) {

    const [state, setState] = useReducer(reducer, {
        contador: props.contador,
        clickstotales: 0,
        rojo: props.contador,
        verde: props.contador,
        amarillo: props.contador
    })






    function incrementarContadorRojo() {
        setState({ type: acciones.incrementarRojo });
    }



    function incrementarContadorVerde() {
        setState({ type: acciones.incrementarVerde });

    }

    function incrementarContadorAmarillo() {
        setState({ type: acciones.incrementarAmarillo });
    }






    function reducer(state, action) {
        switch (action.type) {
            case acciones.incrementarRojo:
                {
                    return {
                        rojo: state.contador + 1,
                        clickstotales: state.clickstotales + 1

                    };
                }

            case acciones.incrementarVerde:
                {
                    return {

                        verde: state.verde + 1,
                        clickstotales: state.clickstotales + 1

                    };
                }
            case acciones.incrementarAmarillo:
                {
                    return {
                        amarillo: state.amarillo + 1,
                        clickstotales: state.clickstotales + 1

                    };
                }
        }

        return (
            <div>
                <p>Contador useReducer</p>
                <button onClick={incrementarContadorRojo} className='rojo'> Rojo </button>
                <button onClick={incrementarContadorVerde} className='amarillo'> Amarillo </button>
                <button onClick={incrementarContadorAmarillo} className='verde'> verde </button>
                <p>Contador rojo : {state.rojo}</p>
                <p>Contador amarillo : {state.amarillo}</p>
                <p>Contador verde : {state.verde}</p>
                <p>Pulsaciones Totales : {state.clickstotales}</p>
                
            </div>
        );
    }
}
export default SemaforoR;
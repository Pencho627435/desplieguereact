import { use, useState } from 'react';
function Semaforo2(props) {
  
  const [contador, setContador] = useState({
    rojo: props.contador,
    verde: props.contador,
    amarillo: props.contador,
    clickstotales: 0
    
  });

    const porcentajeClicksRojo = contador.clickstotales > 0 ? Math.round((contador.rojo/contador.clickstotales)*100) : 0   
    const porcentajeClicksVerde = contador.clickstotales > 0 ? Math.round((contador.verde/contador.clickstotales)*100) : 0
    const porcentajeClicksAmarillo = contador.clickstotales > 0 ? Math.round((contador.amarillo/contador.clickstotales)*100) : 0

    

    function incrementarContador(color) {
      setContador({
        ...contador,
        [color]: contador[color] +1,
        clickstotales: contador.clickstotales + 1
      });
    }
  
  
  
    return (
    
    <div>
      <button onClick={()=>incrementarContador('rojo')} className='rojo'> Rojo </button>
      <button onClick={()=>incrementarContador('amarillo')} className='amarillo'> Amarillo </button>
      <button onClick={()=>incrementarContador('verde')} className='verde'> verde </button>
      <p>Contador rojo {contador.rojo}</p>
      <p>Contador amarillo {contador.amarillo}</p>
      <p>Contador verde {contador.verde}</p>
      <p>Contador Total {contador.clickstotales}</p>
      <p>Rojo {porcentajeClicksRojo} %</p>
      <p>Amarillo {porcentajeClicksAmarillo} %</p>
      <p>Verde {porcentajeClicksVerde} %</p>
    </div>
    );
};      

export default Semaforo2;          
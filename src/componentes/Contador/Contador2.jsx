import { useState } from 'react';
function Contador2() {
  
  const [contador, setContador] = useState({left:0, right:0});

  function incrementarIzqierdo() {
    setContador({
      ...contador,
      left: contador.left + 1
    });
  }

  function incrementarDerecha() {
    setContador({
      ...contador,
      right: contador.right + 1
    });
  }
  
  
    return (
    
    <div>
        <span>{contador.left}</span>
      <button onClick={incrementarIzqierdo}> left </button>
      <button onClick={incrementarDerecha}> Right </button>
      <span>{contador.right}</span>
    </div>
  );
}

export default Contador2;
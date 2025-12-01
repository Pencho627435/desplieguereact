import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// COmponentes --------------------------------------
import Contador from './componentes/Contador/Contador.jsx'
import Contador2 from './componentes/Contador/Contador2.jsx'
import Semaforo1 from './componentes/Contador/Semaforo1.jsx'
import Semaforo2 from './componentes/Contador/Semaforo2.jsx'
import ContadorR from './componentes/Contador/ContadorR.jsx'
import SemaforoR from './componentes/Contador/SemaforoR.jsx'
import Segundero from './componentes/Contador/Segundero.jsx'
import BarraHerramientas from './componentes/Contador/BarraHerramientas.jsx'
import TemaName from './componentes/Contador/TemaName.jsx'
import ListadoCohes from './componentes/ListadoCoches/ListadoCoches.jsx'
//Contextox --------------------------------------
import TemaContext from './contextos/TemaContext.jsx'

// Mocks --------------------------------------
import temas from './mocks/mock-temas.js'
import losCoches from './mocks/mock-coches.js'


function App() {
  let contador = 0;
  

  return (
    <>
      <div>
        <p>ejercicios</p>
        {/* <Contador contador = {contador}></Contador>*/}

        {/*<Contador2></Contador2>*/}

        {/*<ContadorR contador = {contador}></ContadorR>*/}

        {/*<Semaforo1 contador={contador}></Semaforo1>
        <p>SEMAFORO 2</p>
        <Semaforo2 contador={contador}></Semaforo2>*/}
        {/*<SemaforoR contador={contador}></SemaforoR>*/}
        {/*<Segundero contador= {0}></Segundero>*/}
        {/* 
        <TemaContext.Provider value={temas.light} >
          <BarraHerramientas></BarraHerramientas>
          <TemaName></TemaName>
        </TemaContext.Provider> */}

        <ListadoCohes todosLosCoches = {losCoches}></ListadoCohes>



      </div>
    </>
  )
}

export default App

import { useState, FormEvent } from 'react'
import './App.css'

import logoImg from './assets/logo.png'

/* 
Calculo: alcool / gasolina
se o resultado for menor que 0,7 compensa alcool
*/
interface InfoProps{
  title: string;
  gasolina: string | number;
  alcool: string | number;
}

function App() {

  const[gasolinaInput, setGasolinaInput] = useState(0)
  const[alcoolInput, setAlcoolInput] = useState(0)
  const[info,setInfo] = useState<InfoProps>()


  function calcular(event: FormEvent){
    event.preventDefault(); //não atualiza a pagina ao clicar em calcular

    let calculo = (alcoolInput / gasolinaInput)

    if(calculo <= 0.7){
      setInfo({
        title: "Compensa Álcool",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: formatarMoeda(alcoolInput)
      })
    }else{
      setInfo({
        title: "Compensa Gasolina",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: formatarMoeda(alcoolInput)
      })
    }

    console.log(calculo)
  }

  function formatarMoeda (valor: number){
    let valorFormatado = valor.toLocaleString("pt-br", 
      {
        style:"currency",
        currency: "BRL"
      })
    return valorFormatado;
  }

  return (
    <div>
      <main className='container'>
       
        <img
          className="logo"
          src={logoImg}
          alt="Logo calculadora"
        />
        
        <h1 className="title">Qual a melhor opção?</h1>
        
        <br/><br/>

        <form className='form' onSubmit={calcular}>
          <label>
            Álcool (preço por litro)
          </label>
          <input 
            className="inputAlcool"
            type="number"
            placeholder="Preço"
            min="1"
            step="0.01"
            required
            value = {alcoolInput}
            onChange={ (e) => setAlcoolInput(Number(e.target.value))}
          />


       
          <label>
            Gasolina (preço por litro)
          </label>
          <input 
            className="inputGasolina"
            type="number"
            placeholder="Preço"
            min="1"
            step="0.01"
            required
            value = {gasolinaInput}
            onChange={ (e) => setGasolinaInput(Number(e.target.value))}
          />

          
          <input 
            className='submitButton'
            type='submit'
            value="Calcular"          
          />

        </form>

        {info && Object.keys(info).length > 0 && (
          <section className="result">
            <h2 className="result-title">
              {info.title}
            </h2>

            <span>
              Álcool {info.alcool}
            </span>
            <span>
              Gasolina {info.gasolina}
            </span>

           </section>
        )}

      </main>
    </div>
  );
}


export default App

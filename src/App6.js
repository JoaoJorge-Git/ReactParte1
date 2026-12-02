import { useState } from "react"

const Exibir = props => <div>{props.valor}</div>

const Botao = (props) => (
    <button onClick={props.handleClique}> {props.texto}</button>
)

const App6 = () => {
    const [valor, setValor] = useState(0)

    const setNoValor = (novoValor) => () => {
        console.log('setValor atual', novoValor) 
        setValor(novoValor)
    }
    
    /*const ola = (quem) => {
        const gerenciador = () => {
            console.log('Olá', quem)
        }
        return gerenciador
    }*/

    const ola = (quem) => () => {
        console.log('Olá', quem)
    }

    //Não defina um componente dentro de outro componente
    //const Exibir = props => <div>{props.valor}</div>

    return (
        <div>
            <Exibir valor={valor} />
            <Botao handleClique={setNoValor(1000)} texto='mil'/>
            <Botao handleClique={setNoValor(0)} texto='zerar'/>
            <Botao handleClique={setNoValor(valor + 1)} texto='incremntar'/>
        </div>
    )
}


export default App6
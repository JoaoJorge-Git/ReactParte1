import { useState } from "react" //importando a função


/*const App3 = () => {
    const [contador, setContador ] = useState(0) //O componente da função recebe o 'estado' e é inicialidado com 0 [através do useState(0)]
    //A função retorna um array que contem dois itens que são atribuitos a variaveis(contador e setContador)
    setTimeout(//Definindo um intervalo de tempo para realizar a açao
        () => setContador(contador + 1), //Ação a ser realizada, no caso adicionar o valor de contar mais 1 dentro de setContador
        1000 //Intervalo de tempo para a realização da ação (1000 milisegundos ou 1 segundo)
    )
    
    console.log('renderizando...', contador)

    return (
        <div>{contador}</div>
    ) //Depos de retornar a resposta, o React re-renderiza o componente, o useState é chamado e retorna com o valor 1 agora [useState(1)], a função realiza todo o processo novamente e assim segue o loop
}*/

const Exibir = (props) => {
    return (
        <div>{props.contador}</div>
    )
}

const Botao = (props) => {
    return (
        <button onClick={props.onClick}>
            {props.texto}
        </button>
    )
}

const App3 = () => {//Transformando a função para realizar a ação após um evento 
                    //no caso o clique do botão
    const [ contador, setContador] = useState(0)
    console.log('Renderizando com o valor do contador em', contador)

    const aumentarEmUm = () => {
        console.log('Aumentando, valor anterior', contador)
        setContador(contador + 1)    
    }

    const diminuirEmUm = () => {
        console.log('Diminuindo, valor anterior', contador)
        setContador(contador - 1)
    }
    
    const zerarContador = () => {
        console.log('Zerando, valor anterios', contador)
        setContador(0)
    }

    return (
        <div>
            <Exibir contador={contador}/>
            <Botao onClick={aumentarEmUm} texto='mais+'/>
            <Botao onClick={zerarContador} texto='zerar'/>
            <Botao onClick={diminuirEmUm} texto='menos-'/>            
        </div>
    )
}


export default App3
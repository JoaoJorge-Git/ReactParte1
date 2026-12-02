import { useState } from "react"


//Uso da expressão useState e outros hooks
const App5 = () => {
    //Desta forma o useState funciona!
    //Pois é o corpo de uma função que define um componente react
    const [idade, setIdade] = useState(0)
    const [nome, setNome] = useState('Juha Tauriainen')

 /*   if (idade > 10 ) {
        //Desta forma não funciona
        //Hooks não podem ser chamados dentro expressões condicionais
        //Neste caso estamos usando IF, que é uma condição
        //Outro exemplo seria dentro de um WHILE
        const [foobar, setFoobar] = useState(null)
    }

    for(let i = 0; i < idade; i ++) {
        //Esse jeito não funciona também
        //Hooks não podem ser chamados dentro de loops como o for
        const [formaCorreta, setFormaCorreta] = useState(false)
    }

    const bemRuim = () => {
        //Esse jeito também não é permitido!
        //Não é permitido usar aqui pois bemRuim 
        // é uma função comum que está dentro do componente
        //O useState não pode ser usado em funções internas de um componente
        //Ele pode ser usado no componente em si
        // Como é o caso de uso no [idade, setIdade] que está dentro do componente
        //Mas não está dentro de uma função dentro do componente
        const [x, setX] = useState(-1000)
    }

    return (
        //...
        setIdade( idade + useState)
    )

*/
}
export default App5
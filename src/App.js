
const Hello = (props) => {//props é um parâmetro que permite a passagem de dados para componentes
    console.log(props)
    return (
        <div> 
            <p> 
                Olá {props.nome}, você tem {props.idade} anos 
            </p> 
        </div> //Nesta div foram definidos os parâmetros nome e idade, eles podem receber objetos definidos pelo usuário ou variáveis 
    )
}

const App = () => {
    const nome = 'Peter'
    const idade = 10 
    


    return (
        <>
            <h1>Olá a todos!</h1>
            <Hello nome='George' idade={26+10}/>
            <Hello nome={nome +' Parker'} idade={idade + 14}/>
            <Hello nome={nome} idade={idade}/>
        </> //Nesta div foram passados os objetos para os props, podendo ser variáveis recebidas como o nome 'Peter' tanto quanto definidas para o caso em específico como 'George'
    )
}

/*const App = () => {
    const hoje = new Date()
    const a = 10
    const b = 20

    return (
        <div>
            <p>Olá Mundo! Hoje é {hoje.toString()}</p>
            <p>
                {a} mais {b} é {a +b}
            </p>
        </div>
    )

    //console.log(hoje, a+b)
    return React.createElememt(
        'div',
        null,
        React.createElement(
            'p', null, 'Olá mundo! Hoje é ', hoje.toString()
        ),
        React.createElememt(
            'p', null, a, ' mais ', b, ' é', a + b
        )
    )*/

export default App
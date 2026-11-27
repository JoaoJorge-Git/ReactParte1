/*const App2 = () => {
    const amigos = [
        {nome: 'Pedro', idade: 17},
        {nome: 'Clara', idade: 19}
    ]

    return (
        <div>
            <p>{amigos[0].nome} {amigos[0].idade}</p>
            <p>{amigos[1].nome} {amigos[1].idade}</p>
        </div>
    )
}*/

/*const Hello = (props) => {
    return (
        <div>
            <p>
                Olá {props.nome}, você tem {props.idade} anos.
            </p>
        </div>
    )
}*/

/*const Hello = (props) => {
    const anoDeNascimento = () => {
        const anoDeHoje = new Date().getFullYear()
        return anoDeHoje - props.idade
    }

    return(
        <div>
            <p>
                Olá {props.nome}, você tem {props.idade} anos.
            </p>
            <p>Então, você nasceu provavelmente em {anoDeNascimento()}.</p>
        </div>
    )
}*/

const Hello = ({nome, idade}) => {    

    const anoDeNascimento = () => new Date().getFullYear() - idade

    return (
        <div>
             <p>Olá {nome}, você tem {idade} anos.</p>
            <p>Então, você nasceu provavelmente em {anoDeNascimento()}.</p>
        </div>
    )
}

const App2 = () => {
    const nome = 'Arton'
    const idade = 135

    return (
        <div>
            <h1>Olá a todos!</h1>
            <Hello nome="Maya" idade={17 + 10} />
            <Hello nome={nome} idade={idade} />
        </div>
    )
}

export default App2

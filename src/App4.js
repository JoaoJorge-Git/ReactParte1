import { useState } from "react"

/**
 * Mostra o histórico de cliques nos botões.
 *
 * Usa **renderização condicional** (Parte 1d): se ainda não houve nenhum
 * clique, mostra uma instrução para o usuário; se houve, mostra a sequência
 * de cliques (ex.: "EEDDE").
 *
 * Existe como componente separado para tirar essa lógica de exibição do App4,
 * que fica responsável só por guardar o estado.
 *
 * @param {Object} props
 * @param {string[]} props.todosOsCliques - Array com um item por clique: 'E' (esquerda) ou 'D' (direita).
 * @returns {JSX.Element} Uma <div> com a instrução inicial ou com o histórico.
 */
const Historico = (props) => {
    // Array vazio = nenhum clique ainda. Atenção: é "length" (já caímos no erro de digitar "lenght",
    // que retorna undefined sem dar erro, e o if nunca entrava).
    if (props.todosOsCliques.length === 0) {
        return (
            <div>
                Clique em um dos botões para usar a aplicação!
            </div>
        )
    }
    // join('') junta os itens do array numa string só, sem separador: ['E','D'] -> "ED"
    return (
        <div>
            Histórico de cliques nos botões: {props.todosOsCliques.join('')}
        </div>
    )
}

/**
 * Botão reutilizável.
 *
 * Recebe a função que trata o clique por props, então o mesmo componente serve
 * para "Esquerda" e "Direita". O Botao não sabe o que acontece quando clicam
 * nele: quem decide é o componente pai (App4). Isso é **passar event handlers
 * para componentes filhos** (Parte 1d).
 *
 * As props são desestruturadas direto nos parâmetros: `({ handleClique, texto })`
 * em vez de `(props)` + `props.handleClique`.
 *
 * @param {Object} props
 * @param {Function} props.handleClique - Função executada no clique. Passe a função, não o resultado dela.
 * @param {string} props.texto - Texto exibido dentro do botão.
 * @returns {JSX.Element} Um <button>.
 */
const Botao = ({ handleClique, texto}) => (
    <button onClick={handleClique}>
        {texto}
    </button>
)

/**
 * Componente principal: dois contadores (esquerda/direita), o histórico de
 * cliques e o total.
 *
 * Guarda todo o estado da aplicação e passa para os filhos (Botao e Historico)
 * só o que cada um precisa, via props. Esse padrão de "estado no pai" é chamado
 * de **elevar o estado** (lifting state up).
 *
 * @returns {JSX.Element} A tela com os contadores, os botões e o histórico.
 */
const App4 = () => {
    /*
     * VERSÃO ANTERIOR (estado como objeto). Mantida como referência de estudo.
     * Um único useState guardava os dois contadores num objeto.
     * Funciona, mas a cada atualização é preciso copiar o objeto inteiro
     * (ver handlers abaixo). Por isso o curso sugere separar em vários useState
     * quando as partes do estado são independentes.
     */
    /*const [cliques, setCliques] = useState({
        esquerda: 0, direita: 0
    })*/

    // Cada parte do estado tem seu próprio useState: [valorAtual, funçãoQueAtualiza].
    const [esquerda, setEsquerda] = useState(0)
    const [direita, setDireita] = useState(0)
    const [todosOsCliques, setTodos] = useState([]) // começa vazio, por isso o Historico mostra a instrução
    const [total, setTotal] = useState(0) // TODO: o total é calculado, mas ainda não aparece na tela (falta usar no JSX)

    /*
     * Handlers da versão com objeto.
     * Usam o spread (...cliques) para criar um NOVO objeto com as propriedades
     * antigas e só sobrescrever a que mudou. Nunca se faz cliques.esquerda++,
     * porque o React exige **imutabilidade**: o estado não pode ser alterado
     * diretamente, só substituído por um valor novo.
     */
    /*const handleCliqueEsquerda = () => {
        const novosCliques = {
            ...cliques, //cria um objeto que tem cópias de todas as propriedades do objeto cliques
            esquerda: cliques.esquerda + 1,
        }
        setCliques(novosCliques)
    }

    const handleCliqueDireita = () => {
        setCliques({...cliques, direita: cliques.direita + 1})
    }*/

    /**
     * Trata o clique no botão "Esquerda": registra 'E' no histórico, soma 1 no
     * contador da esquerda e recalcula o total.
     */
    const handleCliqueEsquerda = () => {
        // concat cria um NOVO array com 'E' no fim (imutável).
        // push alteraria o array do estado diretamente, e o React pode não perceber a mudança.
        setTodos(todosOsCliques.concat('E'))
        // TODO(human): explique em 1-2 linhas por que precisamos da variável atualizaEsquerda
        // em vez de usar setTotal(esquerda + direita) direto.
        const atualizaEsquerda = esquerda + 1
        setEsquerda(esquerda + 1)
        setTotal(atualizaEsquerda + direita)
    }

    /**
     * Trata o clique no botão "Direita". Mesma lógica do handleCliqueEsquerda,
     * espelhada para o lado direito.
     */
    const handleCliqueDireita = () => {
        setTodos(todosOsCliques.concat('D'))
        const atualizaDireita = direita + 1 // mesmo motivo do atualizaEsquerda
        setDireita(direita + 1)
        setTotal(esquerda + atualizaDireita)
    }

    // Passamos a FUNÇÃO (handleCliqueEsquerda) e não a chamada (handleCliqueEsquerda()).
    // Com parênteses, ela rodaria em toda renderização, e não só no clique.
    return (
        <div>
            {esquerda}
            <Botao handleClique={handleCliqueEsquerda} texto='Esquerda'/>
            <Botao handleClique={handleCliqueDireita} texto='Direita'/>
            {direita}
            <Historico todosOsCliques={todosOsCliques} />
        </div>
    )
}

export default App4

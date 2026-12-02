import React from 'react'; //Importando o pacote react
import ReactDOM from 'react-dom/client'; //Pacote react que conecta a interface ao DOM (Document Object Model)
import App from './App'; // Chamando o App.js
import App2 from './App2'; 
import App3 from './App3'; 
import App4 from './App4'; 
import App5 from './App5'; 
import App6 from './App6'; 


//const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />)//Cria uma raiz para exibir componentes Reac no navegador usando um node DOM, o index.html é essa raiz
//O App.js contem os elementos em React, ele é chamado dentro da raiz, que renderiza e exibe os elementos no navegador

//const root2 = ReactDOM.createRoot(document.getElementById('root2')).render(<App2 />)//Para criar uma segunda raiz, o index.html precisa ter dois elementos para ambas raizes                                            

/*let contador = 1

const recarregar = () => {
    ReactDOM.createRoot(document.getElementById('root')).render(
        <App3 contador={contador} />
    )
}

setInterval(() => {
    recarregar()
    contador += 1
}, 1000)*/

//ReactDOM.createRoot(document.getElementById('root')).render(<App3 />)

//ReactDOM.createRoot(document.getElementById('root')).render(<App4 />)

//ReactDOM.createRoot(document.getElementById('root')).render(<App5 />)

ReactDOM.createRoot(document.getElementById('root')).render(<App6 />)




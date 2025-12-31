import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { Provider } from 'react-redux'
import ListaDeContatos from './containers/ListaDeContatos'
import EstiloGlobal from './styles'
import store from './store'
import Formulario from './containers/ListaDeContatos/Formulario'

const rotas = createBrowserRouter([
  {
    path: '/',
    element: <ListaDeContatos />
  },
  {
    path: '/adicionar-contato',
    element: <Formulario />
  }
])

function App() {
  return (
    <Provider store={store}>
      <EstiloGlobal />
      <RouterProvider router={rotas} />
    </Provider>
  )
}

export default App

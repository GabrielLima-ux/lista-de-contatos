import { useDispatch, useSelector } from 'react-redux'
import Contatos from '../../components/Contatos'
import { Container, Titulo } from '../../styles'
import * as S from './styles'
import BotaoAdicionar from '../../components/BotaoAdicionar'

import type { RootReducer } from '../../store'
import { alterarTermo } from '../../store/reducers/filtros'


const ListaDeContatos = () => {
  const dispatch = useDispatch()
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo } = useSelector((state: RootReducer) => state.filtros)

  const filtrarContatos = () => {
    return itens.filter(item => item.nome.toLowerCase().search(termo.toLowerCase()) >= 0)
  }

  return (
    <Container>
      <S.Div>
        <Titulo>Pesquisar:</Titulo>
        <S.CampoTermo value={termo} onChange={evento => dispatch(alterarTermo(evento.target.value))}  type="text" id="termo" />
      </S.Div>
      <ul>
        {filtrarContatos().map((c) => (
          <li key={c.id}>
            <Contatos
              email={c.email}
              nome={c.nome}
              telefone={c.telefone}
              id={c.id}
            />
          </li>
        ))}
      </ul>
      <BotaoAdicionar />
    </Container>
  )
}

export default ListaDeContatos

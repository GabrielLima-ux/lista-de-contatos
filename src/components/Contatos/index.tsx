import { useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'

import * as S from './styles.ts'

import { excluir, editar } from '../../store/reducers/contatos'
import ContatoClass from '../../models/Contato.ts'
import { Titulo } from '../../styles/index.ts'


export type Props = ContatoClass

const Contatos = ({
  nome: nomeOriginal,
  email: emailOriginal,
  telefone: telefoneOriginal,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  useEffect(() => {
    if (nomeOriginal.length > 0) {
      setNome(nomeOriginal)
    }
    if (emailOriginal.length > 0) {
      setEmail(emailOriginal)
    }
    if (telefoneOriginal.length > 0) {
      setTelefone(telefoneOriginal)
    }
  }, [nomeOriginal, emailOriginal, telefoneOriginal])

  function editarContato() {
    setEstaEditando(false)
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
  }

  return (
    <S.Card>
      <Titulo>Nome</Titulo>
      <S.Campo type="text"
        value={nome} onChange={evento => setNome(evento.target.value)}
        disabled={!estaEditando}
        placeholder="Digite o nome"
      />
      <Titulo>E-mail</Titulo>
      <S.Campo type="email"
        value={email} onChange={evento => setEmail(evento.target.value)}
        disabled={!estaEditando}
        placeholder="Digite o email"
      />
      <Titulo>Telefone</Titulo>
      <S.Campo type="tel"
        value={telefone} onChange={evento => setTelefone(evento.target.value)}
        disabled={!estaEditando}
        placeholder="Digite o telefone"
      />
      <hr />

      {!estaEditando ? (
        <>
          <S.BotaoEditar onClick={() => setEstaEditando(true)} type="button">
            Editar
          </S.BotaoEditar>
          <S.BotaoExcluir onClick={() => dispatch(excluir(id))} type="button">
            Excluir
          </S.BotaoExcluir>
        </>
      ) : (
        <>
          <S.BotaoSalvar onClick={() => {
            dispatch(editar({
              id,
              nome,
              email,
              telefone
            }))
            setEstaEditando(false)
          }}>
            Salvar
          </S.BotaoSalvar>
          <S.BotaoCancelar onClick={editarContato}>
            Cancelar
          </S.BotaoCancelar>
        </>
      )}
    </S.Card>
  )
}

export default Contatos

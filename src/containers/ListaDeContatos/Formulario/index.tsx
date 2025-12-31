import { useDispatch } from 'react-redux'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { Container } from '../../../styles'
import { Titulo } from '../../../styles'
import { Card } from '../../../components/Contatos/styles'
import { Campo } from '../../../components/Contatos/styles'
import { Botao } from '../../../styles'
import { cadastrar } from '../../../store/reducers/contatos'
import Contato from '../../../models/Contato'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()
    const contatoParaAdicionar = new Contato(
      nome,
      email,
      telefone,
      10
    )

    dispatch(cadastrar(contatoParaAdicionar))
    navigate('/')
  }

  return(
  <Container>
    <Card onSubmit={cadastrarContato}>
      <Titulo as="h2">Adicione um contato:</Titulo> <br />
      <Titulo>Nome</Titulo>
      <Campo value={nome} onChange={evento => setNome(evento.target.value)} type="text" placeholder="Adicione o nome" id="nome" />
      <Titulo>E-mail</Titulo>
      <Campo value={email} onChange={evento => setEmail(evento.target.value)} type="email" placeholder="Adicione o E-mail" id="email" />
      <Titulo>Telefone</Titulo>
      <Campo value={telefone} onChange={evento => setTelefone(evento.target.value)} type="tel" placeholder="Adicione o telefone" id="telefone" />
      <hr />
      <Botao type="submit" >Cadastrar</Botao>
    </Card>
  </Container>
  )
}

export default Formulario

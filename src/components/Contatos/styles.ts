import styled from 'styled-components'
import cores from '../../styles/cores'
import { Botao } from '../../styles'

export const Card = styled.form`
  display: block;
  background-color: ${cores.cinza};
  padding: 16px;
  border-radius: 8px;
  max-width: 800px;
  width: 100%;
  margin-bottom: 20px;
`

export const Campo = styled.input`
  display: block;
  margin-bottom: 24px;
  max-width: 400px;
  width: 100%;
  padding: 6px;
  border-radius: 6px;
  font-size: 16px;
`

export const BotaoSalvar = styled(Botao)`
  background-color: ${cores.verde};
`
export const BotaoEditar = styled(Botao)`
  background-color: ${cores.preto};
`

export const BotaoExcluir = styled(Botao)`
  background-color: ${cores.vermelho};
`

export const BotaoCancelar = styled(Botao)`
  background-color: ${cores.vermelho};
`

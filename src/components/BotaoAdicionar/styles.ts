import styled from 'styled-components'
import { Link } from 'react-router-dom'
import cores from '../../styles/cores'

export const Circulo = styled(Link)`
  height: 80px;
  width: 80px;
  background-color: ${cores.verde};
  color: #fff;
  position: fixed;
  bottom: 40px;
  right: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  text-decoration: none;
`

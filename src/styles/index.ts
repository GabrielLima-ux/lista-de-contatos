import styled from 'styled-components'
import { createGlobalStyle } from 'styled-components'
import cores from './cores'


const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
    list-style: none;
    resize: none;
    scrollbar-width: none;
  }
`

export const Container = styled.div`
  display: block;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 16px;
  height: 85vh;
  overflow-y: scroll;
`
export const Titulo = styled.label`
  margin-bottom: 8px;
  font-size: 20px;
  font-weight: bold;
`
export const Botao = styled.button`
  padding: 8px;
  border-radius: 6px;
  border: none;
  margin-right: 12px;
  margin-top: 24px;
  cursor: pointer;
  background-color: ${cores.verde};
  color: #fff;
`

export default EstiloGlobal

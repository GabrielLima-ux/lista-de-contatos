import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'

type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: [
    {
      nome: 'Gabriel',
      email: 'gabrieplima0097@gmail.com',
      telefone: '12987110332',
      id: 1
    },
    {
      nome: 'Pedro',
      email: 'pedroplima0099@gmail.com',
      telefone: '11987810722',
      id: 2
    },
    {
      nome: 'Ana',
      email: 'anapsilva0095@gmail.com',
      telefone: '11984160362',
      id: 3
    }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    excluir: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((contato) => contato.id !== action.payload)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indexContato = state.itens.findIndex((c) => c.id === action.payload.id)
    },
    cadastrar: (state, action: PayloadAction<Contato>) => {
      const telefoneJaExiste = state.itens.find((contato) => contato.telefone.toLowerCase() === action.payload.telefone.toLowerCase())
      const emailJaExiste = state.itens.find((contato) => contato.email.toLocaleLowerCase() === action.payload.email.toLowerCase())

      if (telefoneJaExiste) {
        alert('Telefone já cadastrado')
      } else if (emailJaExiste) {
        alert('Email já cadastrado')
      } else {
        state.itens.push(action.payload)
      }
    }
  }
})

export const { excluir, editar, cadastrar } = contatosSlice.actions
export default contatosSlice.reducer

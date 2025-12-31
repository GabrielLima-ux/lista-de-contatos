import { configureStore } from '@reduxjs/toolkit'
import contatosReducer from '../store/reducers/contatos'
import filtrosReducer from '../store/reducers/filtros'


const store = configureStore({
  reducer: {
    contatos: contatosReducer,
    filtros: filtrosReducer
  }
})

export type RootReducer = ReturnType<typeof store.getState>

export default store



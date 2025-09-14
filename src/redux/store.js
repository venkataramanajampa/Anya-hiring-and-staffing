import { configureStore } from '@reduxjs/toolkit'
import siteReducer from './siteSlice'

export const store = configureStore({
  reducer: { site: siteReducer }
})

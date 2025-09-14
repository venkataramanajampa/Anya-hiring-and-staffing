import { createSlice } from '@reduxjs/toolkit'
import { company, services, objectives } from '../data/company'

const initialState = {
  company,
  services,
  objectives
}

const siteSlice = createSlice({
  name: 'site',
  initialState,
  reducers: {
    // placeholders for future API-driven updates
    setCompany(state, action) { state.company = action.payload },
    setServices(state, action) { state.services = action.payload },
    setObjectives(state, action) { state.objectives = action.payload },
  }
})

export const { setCompany, setServices, setObjectives } = siteSlice.actions
export default siteSlice.reducer

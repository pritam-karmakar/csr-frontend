import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
// import type { RootState } from '../store'

// Define a type for the slice state
interface HeaderFilterState {
  financialYearId: string;
  stateId: string;
  districtId: string;
  blockId: string;
  gpId: string;
  villageId: string;
}

// Define the initial state using that type
const initialState: HeaderFilterState = {
  financialYearId: '',
  stateId: '',
  districtId: '',
  blockId: '',
  gpId: '',
  villageId: ''
}

export const headerFilterSlice = createSlice({
  name: 'headerFilter',
  initialState,
  reducers: {
    financialYearAction: (state, action:PayloadAction<string>) => {
      state.financialYearId = action.payload
    },
    stateAction: (state, action:PayloadAction<string>) => {
      state.stateId = action.payload
    },
    districtAction: (state, action:PayloadAction<string>) => {
      state.districtId = action.payload
    },
    blockAction: (state, action:PayloadAction<string>) => {
      state.blockId = action.payload
    },
    gpAction: (state, action:PayloadAction<string>) => {
      state.gpId = action.payload
    },
    villageAction: (state, action:PayloadAction<string>) => {
      state.villageId = action.payload
    },
  },
})

export const { financialYearAction, stateAction, districtAction, blockAction, gpAction, villageAction } = headerFilterSlice.actions

// Other code such as selectors can use the imported `RootState` type
// export const selectCount = (state: RootState) => state.headerFilter.value

export default headerFilterSlice.reducer
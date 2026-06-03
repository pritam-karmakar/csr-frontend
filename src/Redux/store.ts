import { configureStore } from '@reduxjs/toolkit'
import headerFilterSlice from './slices/headerFilterSlice'
import commonSlice from './slices/commonSlice'

export const store = configureStore({
  reducer: {
    headerFilter: headerFilterSlice,
    common: commonSlice
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
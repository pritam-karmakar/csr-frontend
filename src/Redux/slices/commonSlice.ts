import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axiosInstance from "../../Services/AxiosInstance";

interface CommonState {
  financialYears: any;
  verticals: any,
  verticalProjects: any
}

// Define the initial state using that type
const initialState: CommonState = {
    financialYears: [],
    verticals: [],
    verticalProjects: []
}

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    financialYearsAction: (state, action:PayloadAction<any>) => {
      state.financialYears = action.payload
    },
    verticalAction: (state, action:PayloadAction<any>) => {
      state.verticals = action.payload
    },
    verticalProjectsAction: (state, action:PayloadAction<any>) => {
      state.verticalProjects = action.payload
    }
  },
  extraReducers(builder) {
    builder.addCase(fetchVerticalProjectThunk.fulfilled, (state, action) => {
      state.verticalProjects.push(...action.payload)
    })
  },
})

export const fetchVerticalProjectThunk = createAsyncThunk(
  'csr/getVerticalsAndProjects',
  async (thunkAPI) => {
    const response = await axiosInstance.get('csr/getVerticalsAndProjects');
    if(response.status){
      return response.data
    }else{
      return []
    }
    
  },
)

export const { financialYearsAction, verticalAction, verticalProjectsAction } = commonSlice.actions;

export default commonSlice.reducer
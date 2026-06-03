import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axiosInstance from "../../Services/AxiosInstance";

interface ChartState {
  projectSlug:string,
  skillDevChartData:any
}

// Define the initial state using that type
const initialState: ChartState = {
    projectSlug:'',
    skillDevChartData:[]
}

export const chartSlice = createSlice({
  name: 'chart',
  initialState,
  reducers: {

    projectSlugAction: (state, action:PayloadAction<any>) => {
        state.projectSlug = action.payload
      },
      skillDevChartDataAction: (state, action:PayloadAction<any>) => {
        state.skillDevChartData= action.payload
      },
  },
  extraReducers(builder) {
    builder.addCase(fetchSkillDevChartsData.fulfilled, (state, action) => {
      state.skillDevChartData.push(...action.payload)
    })
  },
})

export const fetchSkillDevChartsData = createAsyncThunk(
  'csr/skill_dev_chart_list?projectSlug=',
  async (projectSlug) => {
    console.log("slice",projectSlug);
    
    const response = await axiosInstance.get(`csr/skill_dev_chart_list?projectSlug=${projectSlug}`);
    if(response.status){
      return response.data
    }else{
      return []
    }
    
  },
)

export const { skillDevChartDataAction } = chartSlice.actions;

export default chartSlice.reducer
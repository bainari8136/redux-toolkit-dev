
import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";



export const fetchUsers=createAsyncThunk(
    'users/fetchUsers',async(args,thunkAPI)=>{

        const response=await fetch("http://localhost:8000/api/users")

        const data=await response.json()

        return data.users

    })


export const userSlice=createSlice({
    name:'users',
    initialState:{
        data:[],
        status:'idle',
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{

        builder.addCase(fetchUsers.pending,(state)=>{state.status="loading"})
               .addCase(fetchUsers.fulfilled,(state,action)=>{
                state.status='succeeded'
                state.data=action.payload
               })
               .addCase(fetchUsers.rejected,(state,action)=>{
                 state.status='failed'
                 state.error=action.error.message
               })

    }})


    export default userSlice.reducer;
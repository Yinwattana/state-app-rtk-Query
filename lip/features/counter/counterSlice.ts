import { createSlice } from "@reduxjs/toolkit"

interface CounterState{
    value: number
}

// 1. initialize state
const initialState: CounterState = {
    value: 10
}

// 2. create Reducer (slice)
export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state)=> {
            state.value -= 1
        }
    }
})
// 3. export 
export const {increment,decrement} = counterSlice.actions

export default counterSlice.reducer
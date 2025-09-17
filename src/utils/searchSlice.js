import { createSlice } from "@reduxjs/toolkit";


const searchSlice = createSlice({
    name: "search",
    initialState:{

    },
    reducers:{
        cacheresults:(state,  action) =>{
           Object.assign(state, action.payload);
            
            // Check if we exceed 10 objects
            const keys = Object.keys(state);
            if (keys.length > 10) {
                // Remove the first key (oldest)
                delete state[keys[0]];
            }
        },
        
    }
})

export const {cacheresults} = searchSlice.actions
export default  searchSlice.reducer
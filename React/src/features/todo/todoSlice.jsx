import { createSlice } from "@reduxjs/toolkit";
//createSlice is a helper that bundles: state name, 
// initial state, reducer functions, and auto-generates action creators + action types.

const todoListSlice = createSlice({
    name : 'todolists',
    initialState : [],
    reducers : {
        setTodos: (state, action) => action.payload,
        addList : (state, action)=>{
           state.push(action.payload);
            //state.push is valid bcz Immer converts this into an immutable update
            },
        deleteList: (state, action) => {
      return state.filter((todo) => todo.id !== action.payload);
      // keep all except the one with matching id
    },
    }
})

export const {setTodos,addList, deleteList} = todoListSlice.actions
// createSlice  auto generated action creators for each reducer
// just exporting addList() action creator so components can dispatch it
// like dispatch(addList('write Notes'))
// this creates an acyion like {type: "todoLists/addList", payload : 'Write Notes'}


export default todoListSlice.reducer

//The store will use this reducer under some key 
// (e.g., todos) when we configure the store:
// reducer : {todoLists : todoListSlice.reducer}

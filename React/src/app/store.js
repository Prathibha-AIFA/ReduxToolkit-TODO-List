// this is where we store the data
import { configureStore } from "@reduxjs/toolkit";
import todoListreducer from '../features/todo/todoSlice'

export default configureStore({
    reducer : {
        todoLists : todoListreducer,
    }
})
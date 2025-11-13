import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  todo: [
    { id: nanoid(), task: 'Learn Redux Toolkit', completed: false, createdAt: Date.now() }
  ]
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todo.push({
        id: nanoid(),
        task: action.payload.task,
        completed: false,
        createdAt: Date.now()
      });
    },
    deleteTodo: (state, action) => {
      state.todo = state.todo.filter(t => t.id !== action.payload);
    },
    updateTodo: (state, action) => {
      const { id, task } = action.payload;
      const todo = state.todo.find(t => t.id === id);
      if (todo) todo.task = task;
    },
    toggleComplete: (state, action) => {
      const todo = state.todo.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    }
  }
});

export const { addTodo, deleteTodo, updateTodo, toggleComplete } = todoSlice.actions;
export default todoSlice.reducer;

import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = [
    { id: '1', name: 'Learn Redux', description: 'Deep study.', completed: false },
];

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.push(action.payload);
            },
            prepare(name, description) {
                return {
                    payload: {
                        id: nanoid(),
                        name,
                        description,
                        completed: false,
                    },
                };
            },
        },
        toggleTodo: (state, action) => {
            const todo = state.find(todo => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        deleteTodo: (state, action) => {
            return state.filter(todo => todo.id !== action.payload);
        },
    },
});

export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
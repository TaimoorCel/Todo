import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from '../features/todos/todoSlice';

const Todo = () => {
    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleAddTodo = () => {
        if (name && description) {
            dispatch(addTodo(name, description));
            setName('');
            setDescription('');
        }
    };

    return (
        <div>
            <h1>Todo List</h1>
            <div>
                <input
                    type="text"
                    placeholder="Todo Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button onClick={handleAddTodo}>Add Todo</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Description</th>
                        <th>Satus</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {todos.map(todo => (
                        <tr key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                            <td>{todo.name}</td>
                            <td>{todo.description}</td>
                            <td>
                                {todo.completed ? 'Completed' : 'Not Completed'}
                            </td>
                            <td>
                                <button onClick={() => dispatch(toggleTodo(todo.id))}>
                                    {todo.completed ? 'Unmark' : 'Complete'}
                                </button>
                                <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Todo;
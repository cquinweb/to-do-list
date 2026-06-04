import AppRouter from './router/AppRouter.jsx';
import { nanoid } from "nanoid";
import {useState} from "react";

function App() {
    const [todoList, setTodoList] = useState([
        {id: nanoid(),
        content: "Item",
        completed: true,
        },
        {id: nanoid(),
            content: "Item2",
            completed: true,
        },
        {id: nanoid(),
            content: "Item3",
            completed: true,
        },
    ]);
    function addTask(newTask) {
        setTodoList([
            ...todoList,{
            id: nanoid(),
                content: newTask,
                completed: false,
            },
        ]);
    }
    function deleteTask(id) {
        setTodoList(todoList.filter((task) => task.id !==id));
    }
    function toggleTask(id) {
        setTodoList(
            todoList.map((task) =>
                task.id === id ? {...task, completed: !task.completed} : task
            )
        );
    }

    return (
        <AppRouter
        todoList={todoList}
        addTask={addTask}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
        />
    );
}

export default App;
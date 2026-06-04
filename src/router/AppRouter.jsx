import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Dashboard from "../pages/Dashboard.jsx";
import AddTodo from "../pages/AddTodo";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";


export default function AppRouter({todoList, addTask, deleteTask, toggleTask}) {
    return (
        <BrowserRouter>
            <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Dashboard
                        todoList={todoList}
                        deleteTask={deleteTask}
                        toggleTask={toggleTask}
                            />
                        }
                        />
                        <Route path="dashboard" element={
                            <Dashboard
                            todoList={todoList}
                            deleteTask={deleteTask}
                            toggleTask={toggleTask}
                        />}/>
                    <Route path="contact" element={<Contact />} />
                        <Route path="addtodo" element={<AddTodo addTask={addTask} />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
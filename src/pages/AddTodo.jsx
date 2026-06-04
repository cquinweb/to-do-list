import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTodo({ addTask }) {
    const [todo, setTodo] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();

        if (todo.trim() === "") return;

        addTask(todo);
        setTodo("");
        navigate("/dashboard");
    }

    return (
        <div className="min-h-screen bg-slate-800">
            <div className="max-w-2xl mx-auto pt-10 px-6">
                <h1 className="text-3xl text-slate-100 mb-6">Add Todo</h1>

                <form onSubmit={handleSubmit}>
                    <label
                        htmlFor="todo-item"
                        className="text-slate-100 mb-1 block"
                    >
                        Ajouter une tâche :
                    </label>

                    <input
                        id="todo-item"
                        type="text"
                        className="w-full rounded px-3 py-2 bg-white mb-3 text-black"
                        value={todo}
                        onChange={(e) => setTodo(e.target.value)}
                    />

                    <button
                        type="submit"
                        disabled={todo.trim() === ""}
                        className="mb-4 mt-4 py-2 px-4 bg-slate-50 rounded min-w-[115px] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Ajouter
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddTodo;
import { useState } from "react";
import Item from "./Item.jsx";
import {nanoid} from "nanoid";



function Home() {
    const [todoList,  setTodoList]=useState(
        [
            {id: nanoid(),
                content : "Item",
                completed: true
            },
            {id: nanoid(),
                content: "Item2",
                completed: false

            },
            {id:nanoid(),
                content: "Item3",
                completed: false
            }
        ]
    );
    const [todo, setToDo]=useState("");
    function handleSubmit(e) {
        e.preventDefault();
        if (todo ===  "") return;
        setTodoList([...todoList, {id: nanoid(), content: todo}]);
        setToDo("");
    }

    const totalTask = todoList.length;
    const openTask = todoList.filter ((task) => task.completed === false).length;
    const finishedTask = totalTask - openTask;



    return (
        <div className="h-screen bg-slate-800">
            <div className="max-w-4xl mx-auto pt-20 px-6">
                <h1 className="text-3xl text-slate-100 mb-4">To do list</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="todo-item"
                           className="text-slate-100 mb-1 block">ajouter une chose a faire:</label>

                    <input id="todo-item" type="text" className="w-full rounded px-3 py-2 bg-white mb-3 text-black"
                           value={todo} onChange={ e=>setToDo(e.target.value)}
                    />
                    <button type="submit" className="mb-4 mt-4 py-2 px-4 bg-slate-50 rounded min-w-[115px]">
                        Ajouter
                    </button>
                </form>


                <ul>
                    {todoList.map(item => (
                        <Item key={item.id} item={item} />
                    ))}

                </ul>

                <div >
                  <p className="text-white">totalTask:{totalTask}</p>
                    <p className="text-white">openTask:{openTask}</p>
                    <p className="text-white">finishedTask:{finishedTask}</p>
                </div>

            </div>

        </div>
    );
}
export default Home;


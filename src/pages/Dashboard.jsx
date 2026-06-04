import {useState} from 'react';
import Item from "../components/Item.jsx";



function Dashboard({todoList, deleteTask, toggleTask}) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const totalTask = todoList.length;
    const finishedTask = todoList.filter((task) => task.completed).length;
    const openTask = todoList.filter ((task)=> !task.completed).length;

    const filteredTasks = todoList
        .filter((task) =>
            task.content.toLowerCase().includes(search.toLowerCase())
        )
        .filter((task) => {
            if (filter === "done") return task.completed;
            if (filter === "open") return !task.completed;
            return true;
        });




    return (
        <div className="min-h-screen bg-slate-800">
            <div className="max-w-4xl mx-auto pt-10 px-6">
                <h1 className="text-3xl text-slate-100 mb-6">Dashboard</h1>

                <input
                    type="text"
                    placeholder="....."
                    className="w-full rounded px-3 py-2 bg-white mb-4 text-black"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    />
                <div className="flex gap-3 mb-6">
                    <button
                        onClick={() => setFilter("all")}
                        className="py-2 px-4 bg-slate-200 rounded"
                    >
                        Todas
                    </button>

                    <button
                        onClick={() => setFilter("open")}
                        className="py-2 px-4 bg-slate-200 rounded"
                    >
                        abiertas
                    </button>

                    <button
                        onClick={() => setFilter("done")}
                        className="py-2 px-4 bg-slate-200 rounded"
                    >
                        Terminadas
                    </button>
                </div>
                <ul className="mb-6">
                    {filteredTasks.map((item)=> (
                        <Item
                        key={item.id}
                        item={item}
                        deleteTask={deleteTask}
                        toggleTask={toggleTask}
                        />
                    ))}
                </ul>


                <div className="text-white space-y-2">
                    <p>Total task: {totalTask}</p>
                    <p>Finished task: {finishedTask}</p>
                    <p>Open task: {openTask}</p>
                </div>
        </div>
        </div>
    );
}
export default Dashboard;


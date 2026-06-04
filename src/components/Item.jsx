export default function Item({ item, deleteTask, toggleTask }) {
    return (
        <li className="p-3 bg-zinc-200 mb-2 rounded flex items-center gap-3">

            <span
                className={`flex-1 ${
                    item.completed ? "line-through text-gray-500" : "text-black"
                }`}
            >
                {item.content}
            </span>

            <button
                onClick={() => toggleTask(item.id)}
                className="bg-green-600 px-3 py-1 rounded text-white"
            >
                ✓
            </button>

            <button
                onClick={() => deleteTask(item.id)}
                className="bg-red-600 px-3 py-1 rounded text-white"
            >
                X
            </button>

        </li>
    );
}
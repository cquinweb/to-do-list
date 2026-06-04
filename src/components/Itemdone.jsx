export default function Itemdone ({item}){
    return(


            <li className="p-2 bg-zinc-200 mb-2 rounded flex">
                <span>{item.content}{item.id}</span>
                <button className="ml-auto bg-green-600 w-6 h-6 rounded text-zinc-200"> ✓ </button>
            </li>
    )
}
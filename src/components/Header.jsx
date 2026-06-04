import { Link } from "react-router-dom";


function Header() {
    return (
        <header className="bg-slate-900 p-4">
            <nav>
                <ul className="flex gap-6 justify-center text-slate-100">
                    <li><Link to="/dashboard"> Dashboard</Link></li>
                    <li><Link to="/addTodo">AddTodo</Link></li>
                    <li><Link to="/contact">Contact</Link></li>

                </ul>
            </nav>
        </header>
    );
}
export default Header;
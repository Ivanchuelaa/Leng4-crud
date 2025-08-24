import { Link } from "react-router";
import logo from "../assets/logolampara.png"

export const Header = ()=>{
    return(
        <header className="h-14 orange-500 flex items-center gap-4 justify-center px-4">
        <Link to="/" className="flex items-center">
        <img
          src={logo}
          alt="Mi Sitio Logo"
          className="h-10 w-auto mr-4"
        />
      </Link>
            <Link to={"/"}><span className="text-white cursor-pointer hover:bg-slate-800 p-4 rounded-4xl">Inicio</span></Link>
            <Link to={"/productos"}><span className="text-white cursor-pointer hover:bg-slate-800 p-4 rounded-4xl">Productos</span></Link>
            <Link to={"/ventas"}><span className="text-white cursor-pointer hover:bg-slate-800 p-4 rounded-4xl">Ventas</span></Link>
            <Link to={"clientes"}><span className="text-white cursor-pointer hover:bg-slate-800 p-4 rounded-4xl">Clientes</span></Link>
        </header>
    )
}
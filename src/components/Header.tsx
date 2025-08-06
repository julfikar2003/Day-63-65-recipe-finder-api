import { Link } from "react-router-dom"


const Header = () => {
  return (
    <header className="bg-green-600 text-white p-4 shadow">
        <nav className="flex justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-2">
                <img src="/recipe.jpg" alt="Logo" className="w-10 h-10 rounded-full hover:animate-spin" />
            </div>
            <h1 className="font-bold text-xl">Recipe Finder</h1>
            <div className="space-x-4">
            <Link className="hover:underline" to='/'>Home</Link>
            <Link className="hover:underline" to='/about'>About</Link>
            <Link className="hover:underline" to='/contact'>Contact</Link>
            <Link className="hover:underline" to='/favourite'>Favourite</Link>
            </div>
        </nav>
    </header>
  )
}

export default Header

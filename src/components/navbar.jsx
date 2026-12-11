// import '../styles/navbar.css'
import { Link } from "react-router-dom"
import Logo from "../components/logo"

const Navbar = (props) =>{
    return (
        <nav className='flex  justify-between border-r border-gray-200 p-4'>
            <div className="w-1/3 pt-2 flex  justify-between items-center ">
                <Logo />

                <div className="flex items-center gap-3">
                    <Link to='/' className="opt1">
                        Home
                    </Link>

                    <Link to='/all_blog' className="opt2">
                        All Blogs
                    </Link>
                </div>
                
            </div>
            <div className="login flex justify-center items-center h-14">
                <Link to='/blog_post' className="p-2 rounded-3xl bg-blue-500 active:scale-95">Post Blog</Link>
            </div>
        </nav>
    )
}

export default Navbar
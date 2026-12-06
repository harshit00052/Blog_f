// import '../styles/navbar.css'
import { Link } from "react-router-dom"
import Logo from "../components/logo"

const Navbar = (props) =>{
    return (
        <nav className='h-screen flex flex-col justify-between border-r border-gray-200 p-4 sticky top-0'>
            <div className="h-1/3 pt-2 flex flex-col justify-between ">
                <Logo />

                <div className="flex flex-col items-center gap-3">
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
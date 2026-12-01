// import '../styles/navbar.css'
import Logo from "../components/logo"

const Navbar = (props) =>{
    return (
        <nav className='h-full flex flex-col justify-between border-r border-gray-200 p-4'>
            <div className="h-1/3 pt-2 flex flex-col justify-between ">
                <Logo />

                <div className="flex flex-col gap-3">
                    <button className="opt1">
                        Home
                    </button>

                    <button className="opt2">
                        Blogs
                    </button>

                    <button className="opt3">
                        About
                    </button>
                </div>
            </div>
            <div className="login flex justify-center items-center h-14">
                <button className="h-[80%] w-[80%] rounded-3xl bg-blue-500 active:scale-95">LogIn</button>
            </div>
        </nav>
    )
}

export default Navbar
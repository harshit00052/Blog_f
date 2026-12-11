// import "../styles/intro.css"
import bg_img from "../assets/blog-bg.png"

const Intro = () => {
    return (
        <div className="grid lg:grid-cols-[1fr_2fr]">
            <div className="lg:max-w-[43ch]  flex flex-col gap-5 justify-center">
                <div>
                    <p className="text-sm">A PERSONAL SPACE FOR IDEAS</p>
                    <h1 className="text-5xl text-red-700">Ideas, experiences & stories worth sharing.</h1>
                </div>

                <div>
                    <p className="text-xl">Welcome to my little corner of the internet.</p>
                    <p className="text-sm">A place where I share thoughts, experiences, things I'm learning, and ideas that deserve to be explored.</p>
                </div>
            </div>
            <div className="image_content flex items-center ">
                <img src={bg_img} alt="BG"  className=" h-[80%] w-[80%] "/>
            </div>
        </div>
    )
}

export default Intro
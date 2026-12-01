// import "../styles/intro.css"

const Intro = () => {
    return (
        <>
            <div className="flex flex-col gap-8 pt-[20vh]">
                <div>
                    <p className="text-lg">A PERSONAL SPACE FOR IDEAS</p>
                    <h1 className="text-5xl">Ideas, experiences & stories worth sharing.</h1>
                </div>

                <div>
                    <p className="text-xl">Welcome to my little corner of the internet.</p>
                    <p className="text-sm">A place where I share thoughts, experiences, things I'm learning, and ideas that deserve to be explored.</p>
                </div>

                <div className="flex gap-10">
                    <button className="explore">
                        Explore Blogs →
                    </button>
                    <button className="contact">
                        Get in Touch ↗
                    </button>
                </div>
            </div>
            <div className="image_content">
                <h1>hello here i will place the image </h1>
            </div>
        </>
    )
}

export default Intro
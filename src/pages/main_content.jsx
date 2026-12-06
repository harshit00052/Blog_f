import Card from "../components/cards"
import Intro from "../components/intro"
import img1 from "../assets/blog1.jpeg"
import img2 from "../assets/blog2.jpeg"


const MainContent = () => {

    const blogs = 
    [
        {
            id: 1,
            thumbnail: img1,
            category: "Web Development",
            header: "Getting Started with Web Development",
            text: "Web development is one of the most exciting fields in technology. Learn how HTML, CSS, and JavaScript work together to build modern websites.",
            date: "2026-11-15"
        },
        {
            id: 2,
            thumbnail: img2,
            category: "Programming",
            header: "Understanding JavaScript Fundamentals",
            text: "JavaScript is the backbone of modern web development. Understanding variables, functions, arrays, objects, and asynchronous programming will help you become a better developer.",
            date: "2026-11-14"
        }
    ];

    return(
            <div className="grid grid-rows-[80vh_auto] p-10">
                <Intro />

                <section className="flex flex-col gap-5 w-full h-full border-t border-gray-200">
                    <h1 className="text-2xl font-bold pl-3">Featured Blogs</h1>
                    <div className="grid grid-cols-[1fr_1fr]">
                    {
                        blogs.map(function(elem){
                            return <Card key={elem.id} image={elem.thumbnail} category={elem.category} title={elem.header} text={elem.text} date={elem.date}/>
                        })
                    }
                    </div>
                </section>
            
            </div>
    )
}

export default MainContent
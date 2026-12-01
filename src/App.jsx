import Navbar from "./components/navbar";
import Card from "./components/cards"
// import "./App.css"
import Intro from "./components/intro"
import img1 from "./assets/blog1.jpeg"
import img2 from "./assets/blog2.jpeg"
import img3 from "./assets/blog3.jpeg"
import img4 from "./assets/blog4.jpeg"
import img5 from "./assets/blog5.jpeg"
import img6 from "./assets/blog6.jpeg"
import img7 from "./assets/blog7.jpeg"
import img8 from "./assets/blog8.jpeg"
import img9 from "./assets/blog9.jpeg"
import img10 from "./assets/blog10.jpeg"
import l_img from "./assets/company_logo.png"
import p_img from "./assets/profile_pic.jpg"

const app = () => {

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
    },
    {
      id: 3,
      thumbnail: img3,
      category: "React",
      header: "Why React is So Popular",
      text: "React makes building interactive user interfaces easier with reusable components, state management, and its efficient rendering approach.",
      date: "2026-11-12"
    },
    {
      id: 4,
      thumbnail: img4,
      category: "Data Analytics",
      header: "The Power of Data Visualization",
      text: "Data visualization transforms complex datasets into meaningful insights. Tools like Power BI, Tableau, and Python libraries make data easier to understand.",
      date: "2026-11-10"
    },
    {
      id: 5,
      thumbnail: img5,
      category: "Programming",
      header: "How to Become a Better Programmer",
      text: "Becoming a better programmer requires consistent practice, problem-solving skills, and the ability to break complex problems into smaller manageable tasks.",
      date: "2026-11-08"
    },
    {
      id: 6,
      thumbnail: img6,
      category: "Artificial Intelligence",
      header: "Introduction to Machine Learning",
      text: "Machine learning allows computers to learn patterns from data and make predictions without being explicitly programmed for every individual task.",
      date: "2026-11-06"
    },
    
  ];

  return (
    <div className="grid grid-cols-[150px_1fr] h-screen">
      <Navbar />

      <main className=" pl-15 pt-15 overflow-y-auto">
        <div className="grid grid-rows-[100vh_100vh]">

          <section className="grid grid-cols-[1fr_2fr]">
            <Intro />
          </section>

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
      </main>

    </div>
    
  )
}

export default app 
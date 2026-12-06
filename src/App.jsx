import Navbar from "./components/navbar";
import MainContent from "./pages/main_content";
import Blog_post_form from "./pages/Blog_post_form";
import All_blog from "./pages/All_blog";
import { Route, Routes } from "react-router-dom";


const App = () => {

  return (
    <div className="grid grid-cols-[150px_minmax(0,1fr)] h-screen overflow-hidden">
      <Navbar />
      
      <div className="h-screen overflow-y-auto">
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/blog_post" element={<Blog_post_form />} />
          <Route path="/all_blog" element={<All_blog />} />
        </Routes>
      </div>

    </div>
  )
}

export default App 
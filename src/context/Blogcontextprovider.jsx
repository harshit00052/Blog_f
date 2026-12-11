import { useState } from "react"
import Blogcontext from "./Blogcontext"


const BlogContextProvider = ({children}) => {
    
    const [blogPost, setBlogPost] = useState([])


    return(
        <Blogcontext.Provider value={{blogPost, setBlogPost}}>
        {children}
        </Blogcontext.Provider>
    )
}

export default BlogContextProvider
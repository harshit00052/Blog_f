import { useContext } from "react"
import Blogcontext from "../context/Blogcontext"
import Card from "../components/cards"

const All_blog = () => {
    const {blogPost} = useContext(Blogcontext)

    if (blogPost.length == 0) return <h1>No Blog Data</h1>

    return(
        <div className="h-full w-full p-10 grid grid-cols-1 md:grid-cols-2 gap-5 ">
        {
            blogPost.map(function(elem){
                return <Card key={elem.id} image={elem.thumbnail} category={elem.category} title={elem.header} text={elem.text} date={elem.date}/>
            })
        }
        </div>
    )
}

export default All_blog
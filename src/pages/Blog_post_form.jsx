import { useContext, useEffect, useState } from "react"
import Blogcontext from "../context/Blogcontext"

const Blog_post_form = () => {

    const [usersData, setUsersData] = useState([])

    const [userName, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [cat, setCat] = useState("")
    const [head, setHead] = useState("")
    const [text, setText] = useState("")

    const setusername = (e) => {setUsername(e.target.value);}
    const setuseremail = (e) => {setEmail(e.target.value);}
    const setusercat = (e) => {setCat(e.target.value);}
    const setuserhead = (e) => {setHead(e.target.value);}
    const setusertext = (e) => {setText(e.target.value);}

    const {setBlogPost} = useContext(Blogcontext)

    const formHandler = (e) => {
        e.preventDefault();
        let dummy_list = [...usersData]
        let dummy_obj = {itemName:userName, email:email, category:cat, head:head, text:text}

        dummy_list.push(dummy_obj)
        setUsersData(dummy_list)
        setBlogPost(dummy_list)

        setUsername("")
        setEmail("")
        setCat("")
        setHead("")
        setText("")

        console.log(usersData)
    }  

    


    return(
        <main className="h-full grid grid-rows-[40vh_80vh] p-10">
            <div className="flex items-center justify-center">
                <h1 className="max-w-[43ch] text-3xl font-bold text-center">Share your thoughts, express your creativity, and <span className="text-red-700">turn your ideas into stories worth reading </span> !</h1>
            </div>
            <div className="flex justify-center items-center flex-col gap-5 p-10 ">
                <h1 className="text-2xl font-bold">Form For Blog Post</h1>
                <form className="h-full border rounded grid grid-rows-[1fr_1fr_1fr_3fr_1fr] p-5 gap-3 min-w-1/3" onSubmit={formHandler}>

                    <div className="grid grid-cols-[1fr_1fr] gap-5">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name">Name</label>
                            <input type="text" name="name" id="name" placeholder="Name" className="border border-gray-600 p-1 rounded" value={userName} onChange={setusername}/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email">Email</label>
                            <input type="email" name="email" id="email" placeholder="You Email will be Private" className="border border-gray-600 p-1 rounded" value={email} onChange={setuseremail}/>
                        </div>
                    </div>
                
                    <div className="flex flex-col gap-2">
                        <label htmlFor="cat">Category</label>
                        <input type="text" name="cat" id="cat" placeholder="Category" className="border border-gray-600 p-1 rounded"  value={cat} onChange={setusercat}/>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="head">Header</label>
                        <input type="text" name="head" id="head" placeholder="Header" className="border border-gray-600 p-1 rounded" onChange={setuserhead} value={head}/>
                    </div>
                        
                    
                    <div className="flex flex-col gap-2 ">
                        <label htmlFor="text">Text</label>
                        <textarea name="text" id="text" placeholder="Eneter Content" className="border border-gray-600 p-1 h-full w-full rounded" value={text} onChange={setusertext}/>
                    </div>

                    <button type="submit" className="border border-gray-600  rounded">Submit</button>
                </form>
            </div>
        </main>
    )
}

export default Blog_post_form
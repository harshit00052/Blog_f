const Blog_post_form = () => {
    return(
        <main className="h-full grid grid-rows-[40vh_80vh] p-10 overflow-y-auto">
            <div className="flex items-center justify-center">
                <h1 className="max-w-[43ch] text-3xl font-bold text-center">Share your thoughts, express your creativity, and <span className="text-red-700">turn your ideas into stories worth reading </span> !</h1>
            </div>
            <div className="flex justify-center items-center flex-col gap-5 p-10 ">
                <h1 className="text-2xl font-bold">Form For Blog Post</h1>
                <form className="h-full border rounded grid grid-rows-[1fr_1fr_1fr_3fr_1fr] p-5 gap-3 min-w-1/3">

                    <div className="grid grid-cols-[1fr_1fr] gap-5">
                        <div className="flex flex-col gap-2">
                            <label for="name">Name</label>
                            <input type="text" name="name" id="name" placeholder="Name" className="border border-gray-600 p-1 rounded" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label for="email">Email</label>
                            <input type="email" name="email" id="email" placeholder="You Email will be Private" className="border border-gray-600 p-1 rounded" />
                        </div>
                    </div>
                
                    <div className="flex flex-col gap-2">
                        <label for="cat">Category</label>
                        <input type="text" name="cat" id="cat" placeholder="Category" className="border border-gray-600 p-1 rounded" />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label for="head">Header</label>
                        <input type="text" name="head" id="head" placeholder="Header" className="border border-gray-600 p-1 rounded" />
                    </div>
                        
                    
                    <div className="flex flex-col gap-2 ">
                        <label for="text">Text</label>
                        <textarea name="text" id="text" placeholder="Eneter Content" className="border border-gray-600 p-1 h-full w-full rounded"/>
                    </div>

                    <button type="submit" className="border border-gray-600  rounded">Submit</button>
                </form>
            </div>
        </main>
    )
}

export default Blog_post_form
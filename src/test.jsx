import Navbar from "./components/navbar";
import l_img from "./assets/company_logo.png"
import p_img from "./assets/profile_pic.jpg"

const fakeApp = () => {
    return(
        <div className="parent">
            <Navbar logoImg={l_img} P_pic={p_img} />
            <main>
                
            </main>
        </div>
    )
}

export default fakeApp 
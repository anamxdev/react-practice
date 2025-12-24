import "./navbar.css";
import logo from "../assets/logo.png";

function NavBar() {
    return(
        <nav>
            <div className="logo">
                <img src={logo}/>
            </div>
            <div className="contents">
                <p>Home</p>
                <p>About me</p>
                <p>Offer</p>
                <p>Blog</p>
                <p>Contact</p>
            </div>
        </nav>
    )
}

export default NavBar;
import "./App.css";
import NavBar from "./components/navbar.jsx";
import Card from "./components/card.jsx";
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";

function App() {
  return (
    <>
      <NavBar />
      <div className="main">
        <Card 
          bgcolor = "rgba(237, 234, 229)"
          title = <>
                    WELCOME TO MY WORLD,
                    <br />
                    WHERE I CREATE 
                    <br />
                    BEAUTIFUL THINGS
                  </>
          text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        />
        <div className="img1">
          <img src={img1}/>
        </div>
      </div>

      <div className="main">
        <div className="img2">
          <img src={img2}/>
        </div>
        <Card 
          bgcolor = "rgba(255, 255, 255)"
          title = "ABOUT ME"
          text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
        />
      </div>
      </>
  )
}

export default App
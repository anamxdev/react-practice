import "./card.css";
import Button from "./button.jsx";

function Card({ bgcolor, title, text }) {
    const styles = {
        backgroundColor : bgcolor
    }
  return (
    <div className="text" style={styles}>
        <h1>{title}</h1>
        <br/>
        <p>{text}</p>
        <br/>
        <Button />
    </div>
  )
}

export default Card;
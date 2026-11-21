import '../styles/cards.css'


const card = (props) => {
    return (
        <div className="card">
            <img src={props.image} width="170" height="179" alt="IMG" />
            <div className="right">
                <div className="cat">{props.category}</div>
                <div>
                    <h1>{props.title}</h1>
                    <p>{props.text}</p>
                </div>
                <p className="Date">{props.date}</p>
            </div>
        </div>
    )
}

export default card
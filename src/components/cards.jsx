// import '../styles/cards.css'


const Card = (props) => {
    return (
        <div className="h-auto w-auto border-r border-b border-gray-200 p-3">
            <img src={props.image} width="170" height="179" alt="IMG" />
            <div className="flex flex-col gap-5">
                <div className="font-light text-sm">{props.category}</div>
                <div>
                    <h1 className="font-bold text-lg">{props.title}</h1>
                    <p className="text-sm">{props.text}</p>
                </div>
                <p className="Date">{props.date}</p>
            </div>
        </div>
    )
}

export default Card
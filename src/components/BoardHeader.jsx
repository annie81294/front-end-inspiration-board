

const BoardHeader = ({board}) => {
    return(
        <div className = "board-header">
            <h2>⭐ {board.title} </h2>
            <p>Let's keep going! </p>
        </div>
    )
}

export default BoardHeader;
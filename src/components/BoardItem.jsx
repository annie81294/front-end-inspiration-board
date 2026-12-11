const BoardItem = ({ board, onSelect }) => {
  return (
    <div className="board-item">
      <h3>{board.title}</h3>

      <p>{board.description}</p>

      <button onClick={() => onSelect(board.id)}>
        View Board
      </button>
    </div>
  );
};

export default BoardItem;
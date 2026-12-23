

const BoardItem = ({ board, onSelect }) => {
  return (
    <div className="board-item">
      <h3>{board.title}</h3>

      <p>{board.owner}</p>

      <button onClick={() => onSelect(board.board_id)}>
        View Board
      </button>
    </div>
  );
};

export default BoardItem;
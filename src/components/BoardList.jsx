import BoardItem from "./BoardItem";

const BoardList = ({ boards, onSelectBoard }) => {
  return (
    <section className="board-list">
      <h2>All Boards</h2>

      {boards.map((board) => (
        <BoardItem
          key={board.board_id}
          board={board}
          onSelect={onSelectBoard}
        />
      ))}
    </section>
  );
};

export default BoardList;
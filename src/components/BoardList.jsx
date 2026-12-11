import BoardItem from "./BoardItem";

const boards = [
  { id: 1, title: "Inspiration" },
  { id: 2, title: "Travel Ideas" },
  { id: 3, title: "Project Ideas" },
];

const BoardList = ({ boards, onSelectBoard }) => {
  return (
    <section className="board-list">
      <h2>All Boards</h2>

    </section>
  );
}

export default BoardList;
 
import { useState } from "react";
import "./App.css";

import BoardList from "./components/BoardList";
import BoardView from "./components/BoardView";

const boards = [
  { board_id: 1, title: "Ada Motivation", owner: "Nicole" },
  { board_id: 2, title: "Travel Ideas", owner: "Annie" },
  { board_id: 3, title: "Project Ideas", owner: "Daria" },
];

const App = () => {
  const [selectedBoardID, setSelectedBoard] = useState(1);

  const selectedBoard = boards.find(
    (board) => board.board_id === selectedBoardID
  );

  return (
    <div className="app">
      <h1>Inspiration Board</h1>

      <BoardList
        boards={boards}
        onSelectBoard={setSelectedBoard}
      />

      <BoardView
        board={selectedBoard}
        cards={[]}
        onCreateCard={() => {}}
      />
    </div>
  );
};

export default App;

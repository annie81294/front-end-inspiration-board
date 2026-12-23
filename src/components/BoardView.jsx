
//bring all labels, headers, cards together

import BoardHeader from "../components/BoardHeader";
import CardList from "../components/CardList";
import CreateCardForm from "../components/CreateCardForm";


const BoardView = ({board, cards, onCreateCard }) => 
{
    return (
        <section className = "board-view">

            <BoardHeader board = {board} /> 
            <CardList cards = {cards} />
            <CreateCardForm onCreateCard = {onCreateCard} /> 
        </section>
    );

};

export default BoardView;
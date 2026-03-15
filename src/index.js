import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';
import {cards} from './cards';
import Card from './Card'






function CardList(){
  return(
  <main className="card-list">
    {cards.map((card) => {
      
      return (
        <Card key={card.id} card={card}/>
      )
})}
  </main>
  );
}



// function Description(){
//   return <p style={{ marginTop:"1rem"}}> This is first paragraph</p>;
// }

const root =ReactDOM.createRoot(document.getElementById("root"));
root.render(<CardList/>)


 

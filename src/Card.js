function Card(props){
  const {image, title, text, desc } = props.card;

  function clickHandler(e){
    console.log(e.target);
    console.log(e);
  }
  return (
  <section className="card">

    <img onMouseOver={()=>console.log("i am click")} src="image" alt="card_image"/>
    <h3 style={{ marginTop:"1rem"}}>{title}</h3>
    <p>{text}</p>
    <p>{desc}</p>
    <button onClick={clickHandler}>Click Me!</button>
  </section>
  );

}

export default Card;
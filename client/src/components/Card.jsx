const Card = (props) => {
  return (
    <div className="card">
      <h5>
        Date: <span>{props.date}</span>
      </h5>
      <h5>Temp: </h5>
      <div>
        <h5>{props.tempmax}</h5>
        <h5>{props.tempmin}</h5>
      </div>
    </div>
  );
};

export default Card;

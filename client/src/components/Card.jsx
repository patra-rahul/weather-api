// For testing use London, 29aug to 31aug2026
const Card = (props) => {
  return (
    <>
      <div className="card">
        <h5>
          Date: <span>{props.date}</span>
        </h5>
        <h5>
          Temp: <span>{props.temp}°F</span>
        </h5>
        <div>
          <h5>
            Max: <span>{props.tempmax}°F</span>
          </h5>
          <h5>
            Min: <span>{props.tempmin}°F</span>
          </h5>
        </div>
      </div>
    </>
  );
};

export default Card;

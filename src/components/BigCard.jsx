import Element from "./Element";
export default function BigCard(props) {
    return (
        <div className="bigCard">
            <div className="leftBigCard">
                <img src={props.img} />
            </div>
            <div className="rightBigCard">
                <div className="firstRowBigCard">
                    <Flag className="flagDetailBigCard" size={200} country={getFlag(props.flags, driver.Driver.nationality)} />
                    <p>{driver.Driver.givenName} {driver.Driver.familyName}</p>
                </div>
                <div className="middlePartBigCard">
                    <div className="middleLeftBigCard">
                        <pre>Country:  {driver.Driver.nationality}</pre>
                        <pre>Team:  {driver.Constructors[0].name}</pre>
                    </div>
                    <div className="middleRightBigCard">
                        <pre>Birth:  {driver.Driver.dateOfBirth}</pre>
                        <pre className="bioBigCard">Biography:  <a href={driver.Driver.url} target="_blank"><img src="/General/link-white.png" className="linkIconBigCard" /></a></pre>
                    </div>
                </div>
                <div className="standingsBigCard">
                    <p>Points: {driver.points}</p>
                    <p className="positionBigCard">Position: {driver.position}</p>
                    <p>Wins: {driver.wins}</p>
                </div>
            </div>
        </div>
    )
}
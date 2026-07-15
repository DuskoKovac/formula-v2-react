import Element from "./Element"

export default function SmallCard(props) {

    return (
        <div className="smallCard">
            <div className="left-side-smallCard">
                <img src={props.img} />
            </div>

            <div className="upper-smallCard">
                <div className="right-side-smallCard">
                    <Element label={""} data={`${props.firstName} ${props.lastName}`}></Element>

                </div>
            </div>

            <div className="lower-card-smallCard">
                <Element label={props.labels[0]} data={props.nationality}></Element>
                <Element label={props.labels[1]} data={props.team}></Element>
                <Element label={props.labels[2]} data={props.dateOfBirth}></Element>
            </div>
            <div className="standingsSmallCard">
                <Element label={props.labels[3]} data={`${props.position} / ${props.points}`}></Element>
            </div>
        </div>
    )




}
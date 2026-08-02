import '../styles/table.css'

export default function Table(props) {
    return (
        <div className="table-div">

            <table className="table">
                <tbody className="table-body">
                    <tr>
                        {props.labels.map((item) => {
                            return (
                                <th>{item}</th>

                            )
                        })}
                    </tr>
                    {props.values.map((items, i) => {
                        return (
                            <tr key={i}>
                                {items.map((item, i) => (
                                    <td key={i}>{item}</td>
                                ))}
                            </tr>
                        )
                    })}


                </tbody >
            </table >
        </div>
    );
}
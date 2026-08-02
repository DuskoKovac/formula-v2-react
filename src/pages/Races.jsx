import { useEffect } from "react";
import useRaceStore from "../stores/useRaceStore.js"
import Table from "../components/Table.jsx";
import { useNavigate } from "react-router";

export default function Races() {
    const { races, loading, getRaces, getRacesData } = useRaceStore();
    const racesData = getRacesData();
    const labels = ["Round", "Grand Prix", "Circuit", "Date", "Winner"];
    const values = racesData.map((item) => [
        item.Round,
        <div onClick={() => handleClick(item.round)} style={{ cursor: "pointer" }}>{item["Grand Prix"]}</div>,
        item.Circuit,
        item.Date,
        <div onClick={() => handleClickDriver(item["Winner Id"])} style={{ cursor: "pointer" }}>{item.Winner}</div>

    ]);

    const navigate = useNavigate();

    useEffect(() => {
        getRaces();
    }, []);

    const handleClick = (id) => {
        navigate(`/races/details/${id}`);
    };

    const handleClickDriver = (id) => {
        navigate(`/drivers/details/${id}`);
    };

    if (loading) {
        return <p>Loading</p>
    }


    return (
        <div>
            <Table

                labels={labels}
                values={values}
            />
        </div>
    );
}
import { useEffect } from "react";
import useRaceStore from "../stores/useRaceStore.js"
import Table from "../components/Table.jsx";

export default function Races() {
    const { races, loading, getRaces, getRacesData } = useRaceStore();
    const racesData = getRacesData();
    const labels = racesData.length > 0 ? Object.keys(racesData[0]) : [];
    const values = racesData.map(item => Object.values(item));

    useEffect(() => {
        getRaces();
    }, []);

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
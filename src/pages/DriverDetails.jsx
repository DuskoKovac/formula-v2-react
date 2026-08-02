import { useNavigate } from "react-router";
import { useEffect } from "react";
import useDriverStore from "../stores/useDriverStore.js"
import Table from "../components/Table.jsx";
import { fetchDrivers, fetchDriverRaces } from "../services/targetApis.js"

export default function DriverDetails() {

    const navigate = useNavigate();
    const { drivers, loading, getDriverRaces, getDriverDetailsData, getDriverRacesData } = useDriverStore();

    useEffect(() => {
        getDriverRaces();
    }, []);
    console.log("driverRaces from store:", getDriverRacesData());

    if (loading) {
        return <p>Loading</p>
    }

    const driverRacesData = getDriverRacesData();
    const racesLabels = ["Round", "Grand Prix", "Team", "Grid", "Race"]
    const racesValues = driverRacesData.map((item) => [
        item.Round,
        item["Grand Prix"],
        item.Team,
        item.Grid,
        item.Position,
    ]);

    return (
        <div>
            <header className="header">

            </header>
            <Table

                labels={racesLabels}
                values={racesValues}
            />
        </div>

    );

}

import { useEffect } from "react";
import useDriverStore from "../stores/useDriverStore.js"
import Table from "../components/Table.jsx";
import { useNavigate } from "react-router";

export default function Drivers() {
    const navigate = useNavigate();
    const { drivers, loading, getDrivers, getDriverData } = useDriverStore();
    const driverData = getDriverData();
    const labels = ["Position", "Driver Name", "Team", "Driver Points"]
    const values = driverData.map((item) => [
        item.Position,
        <div onClick={() => handleClick(item["Driver Id"])} style={{ width: '50%' }}>
            {item["Driver Name"]}</div>,
        item.Team,
        item["Driver Points"]

    ]);

    useEffect(() => {
        getDrivers();
    }, []);

    const handleClick = (id) => {
        navigate(`/drivers/details/${id}`);
    };

    const handleClickTeam = (id) => {
        navigate(`/teams/details/${id}`);
    };

    if (loading) {
        return <p>Loading</p>
    }

    return (
        <div>
            <header className="header">

            </header>
            <Table

                labels={labels}
                values={values}
            />
        </div>
    );
}
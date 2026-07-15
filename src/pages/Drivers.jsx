import { useEffect } from "react";
import useDriverStore from "../stores/useDriverStore.js"
import Table from "../components/Table.jsx";


export default function Drivers() {
    const { drivers, loading, getDrivers, getDriverData } = useDriverStore();
    const driverData = getDriverData();
    const labels = driverData.length > 0 ? Object.keys(driverData[0]) : [];
    const values = driverData.map(item => Object.values(item));


    useEffect(() => {
        getDrivers();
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
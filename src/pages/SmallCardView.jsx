import { useEffect } from "react";
import useDriverStore from "../stores/useDriverStore.js"
import SmallCard from "../components/SmallCard.jsx";


export default function SmallCardView() {
    const { drivers, loading, getDrivers } = useDriverStore();

    useEffect(() => {
        getDrivers();
    }, []);


    if (loading) {
        return <p>Loading</p>
    }



    return (
        <div>
            {drivers.map((driver) => (
                <SmallCard
                    key={driver.Driver.driverId}
                    img={`/Drivers/${driver.Driver.driverId}.jpg`}
                    labels={["Nationality", "Team", "Date of Birth", "Position / Points"]}
                    nationality={driver.Driver.nationality}
                    team={driver.Constructors[0].name}
                    dateOfBirth={driver.Driver.dateOfBirth}
                    position={driver.position}
                    points={driver.points}
                    firstName={driver.Driver.givenName}
                    lastName={driver.Driver.familyName}

                />


            ))}
        </div>
    );
}
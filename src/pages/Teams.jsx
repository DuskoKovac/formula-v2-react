import { useEffect } from "react";
import useTeamStore from "../stores/useTeamStore.js"
import Table from "../components/Table.jsx";

export default function Teams() {
    const { teams, loading, getTeams, getTeamData } = useTeamStore();
    const teamData = getTeamData();
    const labels = teamData.length > 0 ? Object.keys(teamData[0]) : [];
    const values = teamData.map((item) => [
        item["Team Position"],
        item["Team Name"],
        <a href={item["Team Details"]} target="_blank">
            Details <img src="/General/link-black.png" className="link-icon" />
        </a>,
        item["Team Points"],

    ]);

    useEffect(() => {
        getTeams();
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
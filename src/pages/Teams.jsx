import { useEffect } from "react";
import useTeamStore from "../stores/useTeamStore.js"
import Table from "../components/Table.jsx";
import { useNavigate } from "react-router";

export default function Teams() {
    const { teams, loading, getTeams, getTeamData } = useTeamStore();
    const navigate = useNavigate();

    useEffect(() => {
        getTeams();
    }, []);

    const handleClick = (id) => {
        navigate(`/teams/details/${id}`);
    };

    const teamData = getTeamData();
    const labels = ["Team Position", "Team Name", "Team Details", "Team Points"];

    const values = teamData.map((item) => [
        item["Team Position"],
        <div onClick={() => handleClick(item["Team Id"])} style={{ cursor: "pointer" }}>{item["Team Name"]}</div>,
        <a href={item["Team Details"]} target="_blank">
            Details <img src="/General/link-black.png" className="link-icon" />
        </a>,
        item["Team Points"],

    ]);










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
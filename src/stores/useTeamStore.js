import { create } from "zustand";
import { fetchTeams } from "../services/targetApis.js"

const useTeamStore = create((set, get) => ({
    teams: [],
    teamData: [],
    loading: false,
    error: null,

    getTeams: async () => {
        set({ loading: true });
        try {
            const data = await fetchTeams();
            set({ teams: data.MRData.StandingsTable.StandingsLists[0].ConstructorStandings, loading: false });
        }
        catch (error) {
            set({ error: error.message, loading: false })
        }
    },

    getTeamData: () => get().teams.map((team) => ({
        "Team Name": team.Constructor.name,
        "Nationality": team.Constructor.nationality,
        "URL": team.Constructor.url,
        "Team Points": team.points
    }))

}))
export default useTeamStore;
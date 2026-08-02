import { create } from "zustand"
import { fetchRaces } from "../services/targetApis.js"


const useRaceStore = create((set, get) => ({
    races: [],
    racesData: [],
    loading: false,
    error: null,

    getRaces: async () => {
        set({ loading: true })
        try {
            const data = await fetchRaces();
            set({ races: data.MRData.RaceTable.Races, loading: false })
        }
        catch {
            set({ error: error.message, loading: false })
        }
    },

    getRacesData: () => get().races.map((race) => ({
        "Round": race.round,
        "Grand Prix": race.raceName,
        "Circuit": race.Circuit.circuitName,
        "Date": race.date,
        "Winner Id": race.Results[0].Driver.driverId,
        "Winner": race.Results[0].Driver.familyName,


    }))


}))
export default useRaceStore;
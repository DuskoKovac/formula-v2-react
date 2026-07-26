import { create } from "zustand";
import { fetchDrivers } from "../services/targetApis.js"

const useDriverStore = create((set, get) => ({
    drivers: [],
    driversData: [],
    loading: false,
    error: null,

    getDrivers: async () => {
        set({ loading: true });
        try {
            const data = await fetchDrivers();
            set({ drivers: data.MRData.StandingsTable.StandingsLists[0].DriverStandings, loading: false });
        }
        catch (error) {
            set({ error: error.message, loading: false });
        }


    },

    getDriverData: () => get().drivers.map((driver) => ({
        "Position": driver.position,
        "Driver Name": `${driver.Driver.givenName} ${driver.Driver.familyName}`,
        "Team": driver.Constructors[0].name,
        "Driver Points": driver.points
    }))

}));
export default useDriverStore;
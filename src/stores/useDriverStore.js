import { create } from "zustand";
import { fetchDrivers, fetchDriverRaces } from "../services/targetApis.js"

const useDriverStore = create((set, get) => ({
    drivers: [],
    driversDetails: null,
    driverRaces: [],
    driversData: [],
    driversDetailsData: null,
    driverRacesData: [],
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
    getDriverDetails: async () => {
        set({ loading: true });
        try {
            const data = await fetchDriverDetails();
            set({ driverDetails: data.MRData.StandingsTable.StandingsLists[0].DriverStandings[0], loading: false });
        }
        catch (error) {
            set({ error: error.message, loading: false });
        }


    },
    getDriverRaces: async () => {
        set({ loading: true });
        try {
            const data = await fetchDriverRaces();
            console.log("API response:", data);
            set({ driverRaces: data.MRData.RaceTable.Races, loading: false });
        }
        catch (error) {
            console.log("Error:", error);
            set({ error: error.message, loading: false });
        }

    },

    getDriverData: () => get().drivers.map((driver) => ({
        "Driver Id": driver.Driver.driverId,
        "Position": driver.position,
        "Driver Name": `${driver.Driver.givenName} ${driver.Driver.familyName}`,
        "Team": driver.Constructors[0].name,
        "Driver Points": driver.points
    })),

    getDriverRacesData: () => get().driverRaces.map((race) => ({
        "Round": race.round,
        "Grand Prix": race.raceName,
        "Team": race.Results[0].Constructor.name,
        "Grid": race.Results[0].grid,
        "Position": race.Results[0].position,
    }))

}));
export default useDriverStore;


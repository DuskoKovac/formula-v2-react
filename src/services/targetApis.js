import getData from "../helpers/getData.js"

export const fetchDrivers = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/driverStandings.json");

}
export const fetchRaces = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/results/1");

}
export const fetchTeams = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/constructorStandings.json");

}
export const fetchDriverDetails = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/drivers/vettel/driverStandings.json");

}
export const fetchDriverRaces = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/drivers/vettel/results.json");

}
export const fetchTeamDetails = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/constructors/red_bull/constructorStandings.json");

}
export const fetchTeamResults = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/constructors/red_bull/results.json");

}
export const fetchRaceQualifiers = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/1/qualifying.json");

}
export const fetchRaceResults = () => {
    return getData("https://api.jolpi.ca/ergast/f1/2013/1/results.json");

}


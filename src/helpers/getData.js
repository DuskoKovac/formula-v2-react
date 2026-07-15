const getData = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Fetching failed...")
    }
    return await response.json();
}
export default getData;



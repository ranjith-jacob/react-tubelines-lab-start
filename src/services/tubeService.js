const BASE_URL = `https://api.tfl.gov.uk/line/mode/tube/status`;

const listLines = async () => {
  try {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    // console.log('Data:', data);
    const sortedData = data.sort((a, b) => a.name.toString().localeCompare(b.name.toString()))
    // console.log("Sorted Data:", sortedData);
    // return data;
    return sortedData;
  } catch (err) {
    console.log("TubeService error:", err);
  }
};

// listLines();
export {listLines};
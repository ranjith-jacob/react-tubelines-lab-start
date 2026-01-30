import './App.css'
import * as tubeService from './services/tubeService';
import { useState, useEffect } from 'react';

const App = () => {
  const fetchData = async () => {
    const data = await tubeService.listLines();
    console.log('Data:', data);
    // console.log("Check if targeting status check: ", data[0].lineStatuses[0].statusSeverityDescription)
  };

  const [tubelines, setTubelines] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
          const data = await tubeService.listLines();
          // console.log('Data:', data);
          setTubelines(data);
      } catch (error) {
      console.log(error.message);
      }
    }
    const intervalId = setInterval(fetchData, 500000);
    fetchData();

    return () => clearInterval(intervalId);
  }, []);

  return (
    <main>
      <h1> Tubelines API </h1>
      {tubelines.map((tubeline) => (
        <div key={tubeline.id} className="tubeItem">
          <h3>{tubeline.name}</h3>
          <p>Status: {tubeline.lineStatuses[0].statusSeverityDescription}</p>
        </div>
      ))
      }
    </main>
  );
};

export default App;
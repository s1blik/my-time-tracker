import React, { useEffect, useState }  from 'react';
import PositionList from '../components/PositionList';
import './default.css';


function Positions() {
    const [position, setPositions] = useState([]);
    useEffect(() => {
    fetch('http://localhost:3001/api/positions')
      .then(res => res.json())
      .then(data => setPositions(data))
      .catch(err => console.error(err));
    }, 
    []);
  return (
    <div className="list">
      <h2>Ametid</h2>
      <PositionList />
    </div>
  );
}

export default Positions;
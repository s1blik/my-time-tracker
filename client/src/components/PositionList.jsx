import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PositionList() {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/positions')
      .then(response => {
        setPositions(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Viga API päringus:', error);
        setLoading(false);
      });
  }, []);

    if (loading) return <p>Laadin ameteid...</p>;

  return (
    <div>      
      <ul>
        {positions.map(pos => (
          <li key={pos.position_id}>
            <strong>{pos.position_id}</strong> – {pos.title} {pos.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PositionList;
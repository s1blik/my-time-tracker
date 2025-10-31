import React, { useEffect, useState }  from 'react';
import ContractList from '../components/ContractList';
import './default.css';


function Contracts() {
    const [contract, setContracts] = useState([]);
    useEffect(() => {
    fetch('http://localhost:3001/api/contracts')
      .then(res => res.json())
      .then(data => setContracts(data))
      .catch(err => console.error(err));
    }, 
    []);
  return (
    <div className="list">
      <h2>Lepingud</h2>
      <ContractList />
    </div>
  );
}

export default Contracts;
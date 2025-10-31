import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ContractList() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/contracts')
      .then(response => {
        setContracts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Viga API päringus:', error);
        setLoading(false);
      });
  }, []);

    if (loading) return <p>Laadin lepinguid...</p>;

  return (
    <div>
      <table border="1" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Lepingu ID</th>
            <th>Töötaja</th>
            <th>Amet</th>
            <th>Ameti kirjeldus</th>
            <th>Staatus</th>
            <th>Algus</th>
            <th>Lõpp</th>
            <th>Tüüp</th>
          </tr>
        </thead>
        <tbody>
          {contracts.map(cont => (
            <tr key={cont.contract_id}>
              <td>{cont.contract_id}</td>
              <td>{cont.name}</td>
              <td>{cont.title}</td>
              <td>{cont.description}</td>
              <td>{cont.status ?? ''}</td>
              <td>{cont.begin_at}</td>
              <td>{cont.end_at}</td>
              <td>{cont.contract_type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

/*
  return (
    <div>      
      <ul>
        {contracts.map(cont => (
          <li key={cont.contract_id}>
            <strong>{cont.contract_id}</strong> – {cont.name} {cont.title} {cont.description} {cont.status ?? '' }{cont.begin_at}{cont.end_at}{cont.contract_type}
          </li>
        ))}
      </ul>
    </div>
  );
  */
}

export default ContractList;
import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function EmployeeList() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3001/api/employees')
      .then(response => {
        setEmployees(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Viga API päringus:', error);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    let result = [...employees];

    if (search) {
      result = result.filter(emp =>
        `${emp.first_name} ${emp.last_name}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    result.sort((a, b) => {
      const nameA = `${a.first_name} ${a.last_name}`;
      const nameB = `${b.first_name} ${b.last_name}`;
      return sortAsc
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

    return result;
  }, [employees, search, sortAsc]);

  if (loading) return <p>Laadin töötajaid...</p>;

  return (
    <div>
      <input
        type="text"
        placeholder="Otsi"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <button onClick={() => setSortAsc(!sortAsc)}>
        Sorteeri ({sortAsc ? '↑' : '↓'})
      </button>
      <table border="1" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Töötaja ID</th>
            <th>Eesnimi</th>
            <th>Perenimi</th>
            <th>Staatus</th>            
          </tr>          
        </thead>
        <tbody>
          {filtered.map(emp => (
          <tr key={emp.employee_id} onClick={() => setSelected(emp)}>
            <td>{emp.employee_id}</td>
            <td>{emp.first_name}</td>
            <td>{emp.last_name}</td>
            <td>{emp.status ?? 'Staatus puudub'}</td>
          </tr>
        ))}
          
        </tbody>
      </table>
      

      {selected && (
        <div className="modal">
          <h3>{selected.first_name}</h3>
          <p>Staatus: {selected.status ?? 'Puudub'}</p>
          <button onClick={() => setSelected(null)}>Sulge</button>
          <button onClick={() => navigate(`/employee/${selected.employee_id}`)}>Ava töötaja</button>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
import React, { useEffect, useState }  from 'react';
import EmployeeList from '../components/EmployeeList';
import './default.css';


function Employees() {
    const [employee, setEmployees] = useState([]);
    useEffect(() => {
    fetch('http://localhost:3001/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err));
    }, 
    []);
  return (
    <div className="list">
      <h2>Töötajate nimekiri</h2>
      <EmployeeList />
    </div>
  );
}

export default Employees;
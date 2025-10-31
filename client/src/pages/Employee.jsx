import React, { useEffect, useState }  from 'react';
import { useParams } from 'react-router-dom';
import EmployeeCard from '../components/EmployeeCard';
import './default.css';

function Employee() {
    const { employeeId } = useParams(); // ← input tekib siit
    const [employee, setEmployee] = useState([]);
    useEffect(() => {
    fetch(`http://localhost:3001/api/employee/${employeeId}`)
      .then(res => res.json())
      .then(data => setEmployee(data))
      .catch(err => console.error(err));
    }, 
    [employeeId]);
  return (
    <div className="card">
      <h2>Töötaja</h2>
      <EmployeeCard employee={employee} />
    </div>
  );
}

export default Employee;
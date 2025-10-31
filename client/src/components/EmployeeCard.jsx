// src/components/EmployeeCard.js
import React from 'react';
import './EmployeeCard.css'; // Lisa kui soovid stiile eraldi hoida

function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <h2>{employee.employee_id}</h2>
      <p><strong>Employee ID:</strong> {employee.employee_id}</p>
      <p><strong>Status:</strong> {employee.status}</p>
      <p><strong>Picture:</strong> {employee.Picture }</p>
      <hr />
      <h3>Position Details</h3>
        
    </div>
  );
}

export default EmployeeCard;
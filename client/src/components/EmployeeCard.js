// src/components/EmployeeCard.js
import React from 'react';
import './EmployeeCard.css'; // Lisa kui soovid stiile eraldi hoida

function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <h2>{employee.name}</h2>
      <p><strong>Employee ID:</strong> {employee.id}</p>
      <p><strong>Status:</strong> {employee.status}</p>
      <hr />
      <h3>Position Details</h3>
        <p><strong>Position ID:</strong> {employee.position.id}</p>
        <p><strong>Title:</strong> {employee.position.title}</p>
        <p><strong>Description:</strong> {employee.position.description}</p>
    </div>
  );
}

export default EmployeeCard;
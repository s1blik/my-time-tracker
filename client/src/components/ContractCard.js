// src/components/ContractCard.js
import React from 'react';
import './ContractCard.css';

function ContractCard({ contract }) {
  return (
    <div className="contract-card">
      <h3>Contract Details</h3>
      <p><strong>Contract ID:</strong> {contract.id}</p>
      <p><strong>Start Date:</strong> {contract.startDate}</p>
      <p><strong>End Date:</strong> {contract.endDate || 'Ongoing'}</p>
      <p><strong>Work Hours per Week:</strong> {contract.workHours}</p>
      <p><strong>Contract Type:</strong> {contract.type}</p>
    </div>
  );
}

export default ContractCard;
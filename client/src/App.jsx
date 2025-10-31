import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Employees from './pages/Employees';
import Employee from './pages/Employee';
import Contracts from './pages/Contracts';
import Positions from './pages/Positions';
import Testpage from './tests/Test';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employee/:employeeId" element={<Employee />} />
        <Route path="/contracts" element={<Contracts />} />
        <Route path="/positions" element={<Positions />} />
        <Route path="/testleht" element={<Testpage />} />
      </Routes>
    </Router>
  );
}

export default App;
import React from 'react';
import './default.css';
import logo from '../logo.svg';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="list">
       <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <p><Link to="/employees">Töötajad</Link></p>
          <p><Link to="/contracts">Lepingud</Link></p>
          <p><Link to="/positions">Ametid</Link></p>
          <p><Link to="/testleht">Testleht</Link></p>
        </header>


    </div>
  );
}

export default Home;

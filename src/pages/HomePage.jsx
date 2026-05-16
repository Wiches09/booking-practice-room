import React from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Button2 from '../components/ButtonTransparent';
import './HomePage.css';

function HomePage() {
  return (
    <>
        <Nav />
        <div className="main-page-container">
      <div className="hero-content">
        <h2>บริการห้องซ้อมดนตรี</h2>
        <p>เปิดบริการเวลา 10:00 - 20:00</p>
        <Link to={'/booking'}><Button2 className="button-main"><p className='ButtonText'>จองเลย</p></Button2></Link>
      </div>
    </div>
        
    </>
  );
}

export default HomePage;
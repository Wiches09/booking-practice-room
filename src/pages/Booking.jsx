import React from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Button from '../components/Button';
import Calendar from '../components/Calendar';
import './HomePage.css';

function HomePage() {
  return (
    <>
        <Nav />
        <Calendar></Calendar>
    </>
  );
}

export default HomePage;
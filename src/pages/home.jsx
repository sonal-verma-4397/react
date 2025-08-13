import React from 'react'
import { Link } from 'react-router-dom';
import MyNav from '../components/myNav';

const Home = () => {
  return (
   <>
    <h1>Home</h1>
    <Link to ="/about" >About us</Link></>
  )
}

export default Home;
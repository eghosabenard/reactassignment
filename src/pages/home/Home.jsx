import React from 'react'
import { Navbar } from 'react-bootstrap'
import NavigatorBar from '../../components/navbar/Navigatorbar'
import { useSelector } from 'react-redux'
const Home = () => {
  const count = useSelector((state) => state.counter.value);
  return (
    <div className='container my-5'>
        {/* <NavigatorBar /> */}
        <h1 className='text-primary'>Home {count}</h1>
        <p>Jumia is an E-commerce platform that connects buyers and sellers</p>
    </div>
  )
}

export default Home
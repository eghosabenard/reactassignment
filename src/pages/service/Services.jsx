import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from '../../redux/reducers/CounterSlice'


const Services = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className='container my-5'>
        <h1 className='text-primary'>Counter: {count}</h1>
        <p>Jumia is an E-commerce platform that connects buyers and sellers</p>



        <div>
          <button onClick={() => dispatch(increment())} className="btn btn-primary">Increment</button>
          <button onClick={() => dispatch(decrement())} className="btn btn-warning">Decrement</button>
          <button onClick={() => dispatch(reset())} className="btn btn-danger">Reset</button>
        </div>
    </div>
  )
} 


export default Services
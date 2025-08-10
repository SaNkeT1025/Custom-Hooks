import React from 'react'
import useCounter from '../customhooks/useCounter'

const Counter = () => {
    const {count, increment, decrement} = useCounter();
  return (
    <div>
      <b style={{fontSize: 50}}>{count}</b>
      <br/>
      <button onClick={()=> {increment()}}>Increment</button>
      <button onClick={()=> decrement()}>Decrement</button>
    </div>
  )
}

export default Counter

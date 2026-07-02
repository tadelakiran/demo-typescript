import React, { useState } from 'react'

function Counter() {
    const [count , setCount] = useState<number>(0);


  return (
    <>
      <h2>Count :{count} </h2>
      <button onClick={():void =>setCount(prev=>prev + 1)}>Increase</button>
      <br />
      <button onClick={():void =>setCount(prev=>prev-1)}>Decrease</button>
    </>
  )
}

export default Counter

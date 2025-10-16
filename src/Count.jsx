import React,{useState} from 'react'

function Count() {

    const [count, setCount] = useState(0);

  function add() {
    setCount(c => c + 1);
  }

  return (
    <div>
    <h1 className='header'>Counter Program</h1>
    <p className='Container-count'>count is:</p>
    <p className='count'>{count}</p>
    <button className='button' onClick={add}>Increase</button>
    <button onClick={() => setCount(c => c - 1)}>Decrease</button>
    <button className='button' onClick={() => setCount(0)}>reset</button>
    </div>
  );
}

export default Count

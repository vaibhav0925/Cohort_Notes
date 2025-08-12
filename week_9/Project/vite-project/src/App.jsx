import { useState, useEffect } from "react"

export default function App() {

  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  function increasdCount(){
    setCount(count => count + 1 )
  }

  function decreaseCount(){
    setCount2(count2 => count2 - 1)
  }

  return <div>
    <Counter count = {count} count2 = {count2}/>
    <button onClick={increasdCount}>Increase Count</button>
    <button onClick={decreaseCount}>Decrease Count</button>
  </div>
}

function Counter(props) {

  useEffect(function (){
    console.log("Mount")

    return function() {
      console.log("unmount")
    }
  }, []);


  useEffect(function(){
    console.log("Count Has Changed")

    return function(){
      console.log("clenup in second effect")
    }
  }, [props.count]);

  return <div>
    Counter1 {props.count}
    Counter2 {props.count2}
  </div>
}
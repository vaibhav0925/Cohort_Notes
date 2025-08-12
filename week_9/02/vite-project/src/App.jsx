import { useState, useEffect} from "react"


// conditional rendering
function App() {

  let [counterVisible, setCounterVisible] = useState(true);

  useEffect(function(){
    setInterval(function(){
      setCounterVisible(c => !c)
    }, 5000);
  },[])

  return <div>
    <b>
      Hi  There!
    </b>
    <div style = {{visibility: counterVisible ? "hidden": "visible"}}> <Counter></Counter> </div>
    <h1>Hello</h1>
  </div>
}

// mounting, re-rendering, unmounting
function Counter(){

  // hocking into lifeCycle events of react
  const [count, setCount] = useState(0);

  console.log("Counter")
 
 // gaurd our sertInter from Re-renders
 // logic mounting
  useEffect(function(){
    let clock = setInterval(function(){
      setCount(function(count) {
        return count + 1;
      })
    }, 1000)
    
    // logic unmounting
    return function(){
      clearInterval(clock)
    }
  }, []);
  
  return <div>
    <h1 id= "text">{count}</h1>
  </div>
}

export default App
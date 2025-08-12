import { useState, useEffect } from 'react'
import './App.css'
// import { useFetch  } from './hooks/useFetch';
//import { usePrev } from './hooks/usePrev';
//import { useIsOnline } from './hooks/useIsOnline';
import { useDebounce } from './hooks/useDebounce';

function App (){

  function sendDataToBackend (){
    fetch("api.amazon.com")
  }

  const deBounce = useDebounce(sendDataToBackend)

  return <div>
    <input type='text' onChange={deBounce}></input>
  </div>

  /*
  const [state, setState] = useState(0);
  //const prev = usePrev(state)
  //const isOnline = useIsOnline();

  //console.log({isOnline});

  return <div>
    {state}<br></br>
    <button onClick={()=>{setState((curr)=> curr+1)}}>Increase</button>
    <p>The previous value is {prev}</p>
  </div>
  */
}

export default App;

/*
function App() {
  const [currentPost, setCurrentPost] = useState(1);
  const {finalData, loading, error} = useFetch("https://jsonplaceholder.typicode.com/todos/" + currentPost, 10);

  if (loading){
    return <div>
      Loading...
    </div>
  }
  
  return <div>
    <button onClick={() => setCurrentPost(1)}>1</button>
    <button onClick={() => setCurrentPost(2)}>2</button>
    <button onClick={() => setCurrentPost(3)}>3</button>
    <button onClick={() => setCurrentPost(4)}>4</button>
    {JSON.stringify(finalData)}
  </div>
}
*/


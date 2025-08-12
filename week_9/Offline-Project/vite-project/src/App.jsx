function App(){

  return <div style={{display: "flex", background:"gray"}}>
    <Card>
      <div style={{color:"green"}}>
        Do Your Post Here !!! <br/> <br/>
        <input type={"text"}></input>
      </div>
    </Card>
    <Card>
      Hi There
    </Card>
  </div>
}

function Card({children}){

  return <span style={{backgroundColor: "white", borderRadius: 10, color: "Black", padding:10, margin:10}}>
    {children}
  </span>
}

export default App


/*

// import { PostComponent } from "./Post";
import {useEffect, useState} from "react";


function App() {
  const [ currentTab, setcurrentTab] = useState("feed");
  const [ tabData, setTabData] = useState({});
  const [ loading, setLoading] = useState(true);

  useEffect(function() {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/todos/1' + currentTab)
    .then(async res => {
      const json = await res.json();
      setTabData(json)
      setLoading(false)
    })

  }, [currentTab])

  return <div>
    <button onClick={() => setcurrentTab(1)} style={{color: currentTab== 1 ? "red" : "black"}}>Todo #1</button>
    <button onClick= {() => setcurrentTab(2)} style={{color: currentTab== 2 ? "red" : "black"}}>Todo #2</button>
    <button onClick={()=> setcurrentTab(3)} style={{color: currentTab== 3 ? "red" : "black"}}>Todo #3</button>
    <button onClick={() => setcurrentTab(4)} style={{color: currentTab== 4 ? "red": "black"}}>Todo #4</button>
    <br></br>
    {loading ? "loading..." : tabData.title}
  </div>
}

export default App
*/

/*
function App() {
  const [count, setCount] = useState(1);
  const [count2, setCount2] = useState(1);

  function increaseCount(){
    setCount(count => count + 1)
  }

  function decreaseCount(){
    setCount2(count2 => count2-1)
  }

  useEffect(function(){
    setInterval(increaseCount, 5000);
    setInterval(decreaseCount, 8000);
  }, [])

  useEffect(function(){
    console.log("The count has updated to " + count)
    console.log("The count2 has updated to " + count2)
  }, [count, count2])

  // setInterval(increaseCount,1000)

  return <div>
    <div style={{display: "flex"}}>
      <div style={{backgroundColor: "red", borderRadius: 20, width:20, height:20, paddingLeft:10, paddingTop:10}}>
        {count}
      </div>
    </div>
    <div >
      <img style={{cursor: "pointer"}} src="https://shorturl.at/gXrLO" width={20} />
    </div>
    <button onClick={increaseCount}>Increase Count</button>
  </div>
}

export default App
*/

/*
const Post = [{
    name: "Harkirat",
    subtitle: "10000 followers",
    time: "5m ago",
    image: "https://appx-wsb-gcp-mcdn.akamai.net.in/subject/2023-01-17-0.17044360120951185.jpg",
    description: "Whant to know how to win big? CheckOut how these folks won $5000 in bounties"
  }]
*/

/*

const style = {width: 200, backgroundColor: "White", borderRadius: 10, borderColor: 'Gray', borderWidth: 1,
  padding: 20
}


function PostComponent({name, subTittle, time, image, description}){

  return <div style={style}>
    <div style = {{display: "flex"}}>
      <img src = {image} style={{ width: 30, height:30, borderRadius:20}}></img>
      <div style={{fontSize: 10, marginLeft:10}}>
        <b>
          {name}
        </b>
        <div>
          {subTittle}
        </div>
        {time != undefined ? <div style={{display: "flex", }}>
          <div>{time}</div>
          <img src="https://media.istockphoto.com/id/931336618/vector/clock-vector-icon-isolated.jpg?s=612x612&w=0&k=20&c=I8EBJl8i6olqcrhAtKko74ydFEVbfCQ6s5Pbsx6vfas="
           style={{height:10, width:10}}></img>
        </div> : null}
      </div>
    </div>
    <br></br>
    <div style={{fontSize:12}}>
        {description}
    </div>
  </div>
}
*/


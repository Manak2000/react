import { useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
// jsx-js in html

// import Card from "./components/card"
// import Footer from "./components/footer"
// import Navbar from "./components/navbar"
// function App() {
//   return (
//     <>
//       <Navbar />
//       <div className="cards">

//         <Card title="card 1 " description="card 1 desc" />
//         <Card title="card 2 " description="card 2 desc" />
//         <Card title="card 3 " description="card 3 desc" />
//         <Card title="card 4 " description="card 4 desc" />
//       </div>


//       <Footer />
//     </>
//   )
// }
function App() {
  const [count, setcount] = useState(0)
  const [first, setFirst] = useState(0)
  const [color, setcolor] = useState(0)
  useEffect(() => {
    alert("count was changed")
    setcolor(color + 1)
  }, [count])




  return (
    <>
      <Navbar color={"cyan" + " blue" + color} />

      <div>the count is {count}</div>
      <button onClick={() => { setcount(count + 1) }}>update count</button>
    </>
  )
}






export default App

import React from 'react'
// import "./navbar.css"
import React1, { useEffect } from 'react'
const navbar = ({ color }) => {
  useEffect(() => {
    alert("hi i will run on every render")
  })

  useEffect(() => {
    alert("hey welcome to the page this is the first render")
   
  }, [])

  useEffect(() => {
    alert("hi i am running because the color was changed  ")
  }, [color])

  //example of clean up function
  useEffect(() => {
    alert("hey welcome to my page , this is the first render of app.jsx")
    return () => {
      alert("component was unmounted ")
    }
  }, [])

  return (

    <div>
      i am navbar of {color} hehe</div>



  )
}
//   return (
//     <div>
//       <nav>
//         <ul>
//             <li>home</li>
//             <li>about</li>
//             <li>contact</li>
//         </ul>
//       </nav>
//     </div>
//   )
// }

export default navbar

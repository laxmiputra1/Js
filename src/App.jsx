// import React, { useState } from 'react'
// import VIDEO from './video.json'
// import Container from './Container'
// import "./App.css"

// const App = () => {

//   let [state,setState]=useState(VIDEO)

//   let [vid,setVid]=useState(state[0])
  
//   let handlePlay=(max)=>{
//         setVid(max.videoUrl)
    
//   }


//   return (
//     <div>

//       <Container fun={handlePlay} state={state} vid={vid} ></Container>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'
import VIDEO from './video.json'
import Container from './Container'
import './App.css' // make sure you import the CSS

const App = () => {
  let [state, setState] = useState(VIDEO)
  let [vid, setVid] = useState(state[0])

  let handlePlay = (max) => {
    setVid(max.videoUrl)
  }

  return (
    <div>
      {/* ===== HEADER ===== */}
      <header className="app-header">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" 
          alt="Logo" 
          className="app-logo" 
        />
        <h1 className="app-title">Video Player</h1>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <Container fun={handlePlay} state={state} vid={vid} />
    </div>
  )
}

export default App

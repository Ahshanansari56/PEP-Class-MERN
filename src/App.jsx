import React from 'react'
import Todo from './todo'

export default function App(){
  return (
    <div className="app-container">
      <h1>Todo List</h1>
      <Todo />
    </div>
  )
}
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       {/* <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p> */}
//     </>
//   )
// }

// export default App

// import React, { useState } from "react";
// import Netflix from "./netflix";
// import MovieCard from "./MovieCard";
// import Subscription from "./Subscription";
// import "./App.css";

// function App() {
//   const moviesData = [
//     {
//       id: 1,
//       name: "Stranger Things",
//       rating: "8.7",
//       date: "2016",
//       watched: "40M",
//       img:"https://www.google.com/imgres?q=stranger%20things&imgurl=https%3A%2F%2Fi.guim.co.uk%2Fimg%2Fmedia%2F344f3917f3e40dbb745e498dd31ab84e4b098981%2F0_901_3000_2400%2Fmaster%2F3000.jpg%3Fwidth%3D1200%26height%3D1200%26quality%3D85%26auto%3Dformat%26fit%3Dcrop%26s%3Dcdadb2f0061a9d1671d268efdd5a572d&imgrefurl=https%3A%2F%2Fwww.theguardian.com%2Ftv-and-radio%2F2025%2Fnov%2F14%2Fstranger-things-final-season-cast-interviews&docid=Eh1yqIBwQweiwM&tbnid=16-AKOE-TTH6iM&vet=12ahUKEwi-l_Kmk92SAxUPZWwGHS3HDbcQnPAOegQIIhAB..i&w=1200&h=1200&hcb=2&ved=2ahUKEwi-l_Kmk92SAxUPZWwGHS3HDbcQnPAOegQIIhAB",
//       description: "A group of kids uncover supernatural mysteries."
//     },
//     {
//       id: 2,
//       name: "Money Heist",
//       rating: "8.2",
//       date: "2017",
//       watched: "30M",
//       img:"https://the-dramas.fandom.com/wiki/Money_Heist",
//       description: "A criminal mastermind plans the biggest heist."
//     },
//     {
//       id: 3,
//       name: "Wednesday",
//       rating: "8.1",
//       date: "2022",
//       watched: "25M",
//       img:"https://www.google.com/imgres?q=wednesday&imgurl=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FM%2FMV5BMDE1NjNmZjgtZTg0OC00NjkxLWEzYzItMDNkMTc3YjgxZWQyXkEyXkFqcGc%40._V1_.jpg&imgrefurl=https%3A%2F%2Fwww.imdb.com%2Ftitle%2Ftt13443470%2F&docid=YinMsMAE3r-xIM&tbnid=dC_jTyDTHPyqTM&vet=12ahUKEwi20vvak92SAxVZX2wGHXcRDNUQnPAOegQIGxAB..i&w=1500&h=2222&hcb=2&ved=2ahUKEwi20vvak92SAxVZX2wGHXcRDNUQnPAOegQIGxAB",
//       description: "Wednesday investigates mysteries at Nevermore."
//     }
//   ];

//   return (
//     <div>
//       <Netflix />
//       <div className="cards">
//         {moviesData.map((movie) => (
//           <MovieCard key={movie.id} movie={movie} />
//         ))}
//       </div>
//       <Subscription />
//     </div>
//   );
// }

// export default App;


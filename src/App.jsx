import { useState } from 'react'
import GamePlay from '../components/GamePlay'
import StartGame from '../components/Start_game'
import './App.css'

function App() {
  const [IsGameStartde,setIsGameStarted] = useState(false);

  const toggaleGame = () =>{
    setIsGameStarted((prev) => !prev);
  }

  return (
    <>
    {IsGameStartde ? <GamePlay /> : <StartGame toggale = {toggaleGame} />}
    </>
  )
}

export default App

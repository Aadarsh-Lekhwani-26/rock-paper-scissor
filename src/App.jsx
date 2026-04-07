import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [yourMove, setYourMove] = useState("");
  let [computerMove, setComputerMove] = useState("");
  let [yourScore,setYourScore] = useState(0);
  let [computerScore, setComputerScore] = useState(0)
  let [gamesNumber,setGamesNumber] = useState(0);
  let [winner,setWinner] = useState("");

  let emojis = {"rock":"🪨", "paper":"📄", "scissor":"✄"}
  function changeYourMove(data){
    // choosing your move
    setYourMove(emojis[data])
    setGamesNumber(gamesNumber+1)
    
    // computer's move
    let rand = Math.floor(Math.random() * 3);
    if (rand == 0){
      setComputerMove(emojis["rock"])
    } else if(rand ==1){
      setComputerMove(emojis["paper"])
    } else{
      setComputerMove(emojis["scissor"])
    }

    // update scores and set Winner
    if ((yourMove == "📄" && computerMove == "🪨") || (yourMove == "🪨" && computerMove == "✄") || (yourMove == "✄" && computerMove == "📄")){
      setYourScore(yourScore+1)
      setWinner("You Won!! :)")
    } else{
      setComputerScore(computerScore+1)
      setWinner("You Lost :(")
    }
  }






  return (
    <>
      <div className='game'>
        <h1>ROCK 🪨 PAPER 📄 SCISSOR ✄</h1>
        <div id='moves'>
          <div className='kiskiMove' id='yourMove'>
            <h2>Pick Your Move</h2>
            <ul>
              <li>Rock <button onClick={()=>{changeYourMove("rock")}}>🪨</button></li>
              <li>Paper <button onClick={()=>{changeYourMove("paper")}}>📄</button></li>
              <li>Scissor <button onClick={()=>{changeYourMove("scissor")}}>✄</button></li>
            </ul>
          </div>
          <div className='kiskiMove' id='computerMove'>
            <h2>Computer's Move</h2>
            <h3>{computerMove}</h3>
            </div>
        </div>

       
        <div id='displayScores'>
          <h2>Match!</h2>
          <h4>{yourMove} : {computerMove}</h4>
          <h4>Your Score : Computer Score</h4>
          <div id='winner'>
          <h3>{winner}</h3>
          </div>
          <h4>{yourScore} : {computerScore}</h4>

        </div>
        <h3>Total Games = {gamesNumber}</h3>
      </div>
    </>
  )
}

export default App
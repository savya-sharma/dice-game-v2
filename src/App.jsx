import React, { useState } from 'react'
import img1 from './images/dice_1.png'
import img2 from './images/dice_2.png'
import img3 from './images/dice_3.png'
import img4 from './images/dice_4.png'
import img5 from './images/dice_5.png'
import img6 from './images/dice_6.png'

const App = () => {
  const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
  ]

  const [currentDice, setCurrentDice] = useState(1)
  const [diceImage, setDiceImage] = useState(images[0])
  const [score, setScore] = useState(0)

  function rollDice() {
    const random = Math.floor(Math.random() * 6) + 1
    setCurrentDice(random)
    setDiceImage(images[random - 1])
    setScore(prevScore => prevScore + random)
  }

  return (
    <div className='w-full h-screen flex flex-col justify-between items-center'>
      {/* numbers */}
      <div className="grid grid-cols-20 gap-1 p-4">
        {Array.from({ length: 100 }, (_, i) => (
          <div
            key={i}
            className={`flex items-center justify-center w-10 h-10 rounded transition-all
              ${i + 1 === score ? 'bg-yellow-400 text-black font-extrabold border-2 border-yellow-700 scale-110 shadow-lg z-10' : 'bg-black text-white'}`}>
            {i + 1}
          </div>
        ))}
      </div>

      {/* dice */}
      <div className='flex flex-col gap-4 items-center'>
        <div className='dice-imgs'>
          <img src={diceImage} alt={`dice-${currentDice}`} />
        </div>

        <button
          onClick={rollDice}
          className='bg-black px-6 py-2 rounded text-white'
        >
          Roll
        </button>
        <div className="text-lg font-bold text-green-600">
          Score: {score}
        </div>
      </div>
    </div>
  )
}

export default App
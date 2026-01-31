import { useState } from "react";
import { BsHeartbreakFill } from "react-icons/bs";
import { VscDebugRestart } from "react-icons/vsc";


function DiceGame({ hide }) {
    
    const initialGameState = {
  face: null,
  attempts: 5,
  end: false,
  win: false
};
  const [game, setGame] = useState(initialGameState);

    const play = () => {
      
    // if (game.end) return;

    const randomFace = Math.floor(Math.random() * 6) + 1;

      setGame(prev => {
          return {
              face: randomFace,
              attempts: prev.attempts -1,
              end:  randomFace === hide ||prev.attempts -1 ===0,
              win:randomFace === hide
          };
      });
  };

  const reset = () => {
    setGame(initialGameState);
  };

  return (
      <div className="game-container">
          <div className="img-box">
              <img
              src={game.face === null ? "init.png" : `face${game.face}.png`}
              alt="dice" />
          </div>
          <div className="game-info"> 
              <h2>Dice Game</h2>
              <p className="desp">Roll the dice to find the hidden face</p>
            <p>You rolled: <span>{game.face ?? "-"}</span></p>
            <p>Attempts : <span>{"❤️".repeat(game.attempts)}</span></p>
          </div>
          <div className="game-controls" >
               {game.end ? (
                <div className="result">
                    {game.win ? (
                        <div className="win">
                            <p className="win">you win 🎉 </p>
                            <p>Hidden face: {hide}</p>
                        </div>
                        
                    ) : (
                        <p className="lose">better luck next time <BsHeartbreakFill /> </p>
                    )}
                    <button className="start-btn" onClick={reset}>restart <VscDebugRestart /></button>
                    </div>
                ) : (
                    <button className="start-btn" onClick={play}>Roll Dice 🎲</button>
                )
            }
          </div>
        


    </div>
  );
}

export default DiceGame;

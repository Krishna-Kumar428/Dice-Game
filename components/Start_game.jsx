import { Button } from "../src/styled/Button";
import style from "./Start_game.module.css" ;

const StartGame = ({toggale}) =>{
    return(
        <div className={style.StartGame}>
            <div className={style.leftdiv}>
                <img src="images/dices.png" alt="" />
            </div>
            <div className={style.rightdiv}>
                <h1>DICE GAME</h1>
                <Button onClick={toggale}>Play Now </Button>
            </div>
        </div>
    )
}

export default StartGame ;
import styled from "styled-components";
import Total_score from "./Total_score";
import { useState } from "react";
import Number_Selector from "./Number_Selector";
import RoleDice from "./RoleDice";
import { Button } from "../src/styled/Button";
import ShowRules from "./ShowRules";

const GamePlay = () => {

    // const[selectNumber, setselectNumber] = useState();
    const[selectNumber,setselectNumber] = useState()
    const [currentDice, setcurrentDice] = useState(1)
    const[Score,setScore] = useState(0);
    const[error,setError] = useState();
    const[Hide,setHide] = useState(false);


    const getRandomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };


    const roleDice = () => {
        if(!selectNumber){
            setError("You have not select any number");
            return;
        }

        setError("");

        const randomNumber = getRandomNumber(1, 6);
        setcurrentDice((prev) => randomNumber);


        if(selectNumber === randomNumber){
            setScore((prev) => prev + randomNumber);
        }else{
            setScore((prev) => prev - 1);
        }

        setselectNumber(undefined);
    
    }

    const Reset = () =>{
        setScore(0);
    }

    // console.log(error);
    // document.writeln(selectNumber);
    return (
        <Container>
            <div className="top">
                <Total_score Score = {Score}></Total_score>
                <Number_Selector error={error} selectNumber = {selectNumber} setselectNumber = {setselectNumber}></Number_Selector> 
            </div>
            <RoleDice currentDice = {currentDice} roleDice = {roleDice}></RoleDice>  
            <div className="button-div">
                <Button className="reset-btn" onClick={Reset}>Reset</Button>
                <Button onClick = {() => setHide((prev) => !prev)}> {Hide ? "Hide" : "Show"} Rules</Button>
            </div>
        
            {Hide && <ShowRules/>}
        </Container>
        
    )
}
export default GamePlay;

const Container = styled.div`

   .top{
    max-width: 1280px;
   height: 150px;
   /* background-color: red; */
   margin: auto;
   margin-top: 40px;
   display: flex;
   justify-content: space-between;
   }

   .button-div{
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-width: 220px;
    margin: auto;
   }

   .reset-btn{
    border: 1px solid black;
    background-color: white;
    color: black;
    font-weight: bold;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 14px;
   }

   button:hover{
    background-color: #4770f6;
    border: 1px solid #4770f6;
    color: white;
   }
`
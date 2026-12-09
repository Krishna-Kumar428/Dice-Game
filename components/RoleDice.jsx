import styled from "styled-components";
const RoleDice = ({currentDice, roleDice}) => {
    // const [currentDice, setcurrentDice] = useState(1)

    

    return (
        <Container>
            <div>
                <img src={`images/dice_${currentDice}.png`} alt="Dice 1" onClick={roleDice} />
            </div>
            <p>Click on Dice to Role</p>
            {/* <div className="buttons">
                <button className="reset-btn">Reset Score</button>
                <button className="showrule-btn">Show Rules</button>
            </div> */}
        </Container>
    )
}
export default RoleDice;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    margin-top: 20px;

    p{
        font-size: 23px;
        font-weight: bold;
        font-family: Arial, Helvetica, sans-serif;
    }
    .buttons{
        width: 230px;
        height: 110px;
        /* background-color: green; */
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }
     .reset-btn{
        height: 40px;
        background-color: white;
        border: 2px solid black;
        border-radius: 5px;
        /* font-size: 22px; */
        font-family: Arial, Helvetica, sans-serif;
        font-weight: bold;
        cursor: pointer;

    }
    .reset-btn:hover{
        background-color: black;
        border: 2px solid black;
        color: white;
    }

    .showrule-btn{
        background-color: black;
        border: 2px solid black;
        color: white;
        height: 40px;
        border-radius: 5px;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: bold;
        cursor: pointer;
    }
    .showrule-btn:hover{
        background-color: grey;
        border: 2px solid gray;
        color: black;
        font-weight: bold;
    }
 `
import styled from "styled-components";

const ShowRules = () =>{

    return(
        <Container>
            <h2>How to play Dice Game</h2>
            <p>1. Select any Number</p>
            <p>2. Click on Dice Image</p>
            <p>3. After click on Dice if selected number is equal to dice number you will get same point as dice</p>
            <p>   if you get wrong guess then 1 point will be dedcuted</p>
        </Container>

    )
}

const  Container = styled.div`
    max-width: 720px;
    height: 180px;
    margin: auto;
    padding: 20px;
    align-items: center;
    text-align: center;
    background-color: #c5eef9;
    margin-top: 30px;
    margin-bottom: 30px;
    border-radius: 20px;

    h2{
        font-size: 24px;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: bold;
        margin-bottom: 10px;
        color: #221b4b;
    }
    p{
        font-family: Arial, Helvetica, sans-serif;
        margin-top: 8px;
        line-height: 20px;
    }
`

export default ShowRules;
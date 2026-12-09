import styled from "styled-components";

const Total_score = ({ Score}) => {

    return (
        <Container>
            <h1>{Score}</h1>
            <p>Total Score</p>
        </Container>
    )
}

export default Total_score;

const Container = styled.div`
    width: 135px;
    height: 150px;
    /* background-color: red; */
    text-align: center;
   
    h1{
    font-size: 100px;
    font-family: Arial, Helvetica, sans-serif;
   }
    p{
    font-size: 23px;
    font-family: Arial, Helvetica, sans-serif;
   }
`
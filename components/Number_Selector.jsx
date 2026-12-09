import styled from "styled-components";
const Number_Selector = ({error ,selectNumber,setselectNumber}) => {

    let arr = [1, 2, 3, 4, 5, 6];
    // const[selectNumber,setselectNumber] = useState()
    return (

        <NumberSelecterContainer>
            <div className="error-div"><p className="error">{error}</p></div>
            <div className="buttons-div">
                {arr.map((value, i) => (
                    <Box
                    key={i}
                    onClick={() => setselectNumber(value)}
                    isSelected={value === selectNumber}
                    >
                        {value}
                    </Box>
                ))}
            </div>
            <p>Select Number</p>

        </NumberSelecterContainer>
    )
}

export default Number_Selector;

const NumberSelecterContainer = styled.div`
    width: 550px;
    /* height: 140px; */
    display: flex;
    flex-direction: column;
    align-items: end;
    /* background-color: green; */

    .buttons-div{
        width: 550px;
        display: flex;
        justify-content: space-between;
        /* background-color: aqua; */
    }
    p{
        font-family: Arial, Helvetica, sans-serif;
        font-size: 22px;
        font-weight: bold;
        margin-top: 40px;
    }
    .error-div{
        width: 550px;
        height: 25;
        /* background-color: blue; */
    }
    .error{
        color: red;
        font-family: Arial, Helvetica, sans-serif;
        font-size: 15px;
        padding: 0;
        margin: 0;
    }
`

const Box = styled.div`
    width: 72px;
    height: 72px;
    /* background-color: green; */
    background-color: ${(props) => (props.isSelected? "black" : "white")};
    color: ${(props) => (props.isSelected? "white" : "black")};
    border: 2px solid black;
    font-size: 22px;
    font-weight: bold;
    border-radius: 5px;
    cursor: pointer;
    display: grid;
    place-items: center;
`
import { useState } from "react";
import styled from "styled-components"

const RoleDice = () => {

    const [currentDice, setCurrentDice] = useState();

    const generaterandomNumber = (min , max) => {
       
        return Math.floor(Math.random() * (max -min) + min) ;
    };

    const roleDice = () => {
        const randomNumber = generaterandomNumber(1,7);

        setCurrentDice ((prev)  =>  randomNumber);
    };

  return (
    <DiceContainer>
        <div className="dice"  onClick={roleDice } >
            <img src = "/images/dice/One.jpg"  alt = "dice 1" />
            
        </div>
        <p> Click on Dice to roll</p>
    </DiceContainer>
  )
};

export default RoleDice;

const DiceContainer = styled.div`
    margin-top: 48px;
    display: flex;
    align-items: center;
    flex-direction: column;

    .dice{
        cursor: pointer;
    }

    p{
        
        font-size: 24px;
        
    }
`;
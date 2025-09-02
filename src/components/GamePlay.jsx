import styled from "styled-components";
import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import RollDice from "./RollDice";
import { useState } from "react";
import { Button } from "../styled/Buttons";
import { OutlineButton } from "../styled/Buttons";
import Rules from "./Rules";


const GamePlay = () => {
  const [score, setScore] = useState(0);
  const [SelectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState();
  const [showRules,setShowRules]=useState(false);

  const generateRandomNumber = (Min, Max) => {
    return Math.floor(Math.random() * (Max - Min) + Min);
  };

  const DiceRoll = () => {
    if (!SelectedNumber) {
      setError("You have not selected any number");
      return;
    }
    setError("");
    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice((prev) => randomNumber);

    if (randomNumber == SelectedNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 2);
    }

    setSelectedNumber(undefined);
  };

  const ResetScore =()=>{

    setScore(0);
  }

  return (
    <MainContainer>
      <div className="top_section">
        <TotalScore score={score} />
        <NumberSelector
          error={error}
          setError={setError}
          SelectedNumber={SelectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RollDice currentDice={currentDice} DiceRoll={DiceRoll} />
      <div className="btns">

        <OutlineButton onClick={ResetScore}>Reset Score </OutlineButton>
        <Button
        
        onClick={()=> setShowRules(prev=>!prev)}>
        {showRules ? "Hide ":" Show "}
         Rules </Button>
      </div>

      {showRules&&<Rules />}
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.main`
  padding: 0px 50px;
  .top_section {
    display: flex;
    justify-content: space-between;
    align-items: end;
  }

  .btns{
    margin-top: 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap:20px;
  }
`;

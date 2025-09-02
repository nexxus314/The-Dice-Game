import styled from "styled-components";

const RollDice = ({ currentDice, DiceRoll }) => {
  return (
    <DiceContainer>
      <div className="dice" onClick={DiceRoll}>
        <img src={`images/dices/dice_${currentDice}.png`} alt="dice 1" />
      </div>
      <p>Click on the Dice to Roll</p>
    </DiceContainer>
  );
};

export default RollDice;

const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  .dice {
    cursor: pointer;
  }
  p {
    font-size: 24px;
  }
`;

import styled from "styled-components";

const Rules = () => {
  return (
    <RulesContainer>
         <h2>How to play the Dice Game</h2>
    <div className='text'>
        <p><b>Choose a Number:</b> Before you roll, select any number you believe the dice will land on.</p>
        <p><b>Roll the Dice:</b> Click on the dice to roll it.</p>
        <p><b>Check Your Guess:</b>
            <b>Correct Guess:</b> If the number you chose matches the number on the dice, you win the round.</p>
        <p><b>Incorrect Guess:</b> If your guess is wrong, you will lose 2 points.</p>
    </div>





    </RulesContainer>
  );
};

export default Rules;

const RulesContainer=styled.div`
background-color: #FBF1F1;
padding: 20px;
max-width: 800px;
align-items: center;
margin: 0 auto;
margin-top: 40px;
border-radius:10px;
h2{
    font-size:24px;
    
}
.text p{
    margin-top: 24px;
    gap: 2px;
    margin: 0;
}
    
`;


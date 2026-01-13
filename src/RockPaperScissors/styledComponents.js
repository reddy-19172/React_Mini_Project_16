import styled from 'styled-components'

/* ---------- APP CONTAINER ---------- */
export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #223a5f;
  display: flex;
  flex-direction: column;
  align-items: center;
`

/* ---------- SCORE CARD ---------- */
export const ScoreCard = styled.div`
  border: 2px solid #ffffff;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  width: 90%;
  max-width: 600px;
  margin-top: 30px;
`

export const Heading = styled.h1`
  color: #ffffff;
  font-size: 20px;
  line-height: 1.4;
`

export const ScoreBox = styled.div`
  background-color: #ffffff;
  padding: 16px 24px;
  border-radius: 10px;
  text-align: center;
`

export const ScoreText = styled.p`
  margin: 0;
  font-weight: 600;
`

export const ScoreValue = styled.p`
  margin: 0;
  font-size: 32px;
  font-family: 'Roboto';
`

/* ---------- CHOICES (TRIANGLE) ---------- */
export const ChoicesContainer = styled.div`
  position: relative; /* Base for absolute children */
  width: 300px;
  height: 300px;
  margin-top: 60px;
`

export const ChoiceButton = styled.button`
  position: absolute; /* Required for triangle placement */
  background: transparent;
  border: none;
  cursor: pointer;
`

export const ChoiceImage = styled.img`
  width: 120px;
`

/* ---------- RESULT VIEW ---------- */
export const ResultView = styled.div`
  text-align: center;
  margin-top: 40px;
`

export const ResultRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 50px;
`

export const ResultItem = styled.div`
  color: #ffffff;
`

export const ResultText = styled.p`
  color: #ffffff;
  font-size: 24px;
  font-weight: bold;
  margin-top: 20px;
`

export const PlayAgainButton = styled.button`
  margin-top: 20px;
  padding: 10px 24px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
`

/* ---------- RULES BUTTON ---------- */
export const RulesButton = styled.button`
  position: fixed; /* Stick to bottom-right */
  bottom: 30px;
  right: 30px;
  padding: 6px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
`

/* ---------- RULES POPUP ---------- */
export const RulesPopup = styled.div`
  background-color: #ffffff;
  padding: 25px;
  position: relative; /* For close button */
  border-radius: 10px;
  width: 80%;
  max-width: 600px;
`

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  cursor: pointer;
`

export const RulesImage = styled.img`
  width: 100%;
`

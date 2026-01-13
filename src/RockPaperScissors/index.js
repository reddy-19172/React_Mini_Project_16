import {useState} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import {
  AppContainer,
  ScoreCard,
  Heading,
  ScoreBox,
  ScoreText,
  ScoreValue,
  ChoicesContainer,
  ChoiceButton,
  ChoiceImage,
  ResultView,
  ResultRow,
  ResultItem,
  ResultText,
  PlayAgainButton,
  RulesButton,
  RulesPopup,
  CloseButton,
  RulesImage,
} from './styledComponents'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

const RockPaperScissors = () => {
  const [score, setScore] = useState(0)
  const [isGameOver, setIsGameOver] = useState(false)
  const [userChoice, setUserChoice] = useState({})
  const [opponentChoice, setOpponentChoice] = useState({})
  const [resultText, setResultText] = useState('')

  // 🔹 RANDOM OPPONENT CHOICE
  const getOpponentChoice = () =>
    choicesList[Math.floor(Math.random() * choicesList.length)]

  // 🔹 GAME LOGIC
  const playGame = choice => {
    const opponent = getOpponentChoice()

    setUserChoice(choice)
    setOpponentChoice(opponent)

    if (choice.id === opponent.id) {
      setResultText('IT IS DRAW')
    } else if (
      (choice.id === 'ROCK' && opponent.id === 'SCISSORS') ||
      (choice.id === 'SCISSORS' && opponent.id === 'PAPER') ||
      (choice.id === 'PAPER' && opponent.id === 'ROCK')
    ) {
      setResultText('YOU WON')
      setScore(prev => prev + 1)
    } else {
      setResultText('YOU LOSE')
      setScore(prev => prev - 1)
    }

    setIsGameOver(true)
  }

  // 🔹 PLAY AGAIN
  const onPlayAgain = () => {
    setIsGameOver(false)
    setUserChoice({})
    setOpponentChoice({})
    setResultText('')
  }

  return (
    <AppContainer>
      {/* SCORE CARD */}
      <ScoreCard>
        <Heading>
          ROCK
          <br />
          PAPER
          <br />
          SCISSORS
        </Heading>
        <ScoreBox>
          <ScoreText>Score</ScoreText>
          <ScoreValue>{score}</ScoreValue>
        </ScoreBox>
      </ScoreCard>

      {/* GAME VIEW */}
      {!isGameOver ? (
        <ChoicesContainer>
          {/* Rock */}
          <ChoiceButton
            data-testid="rockButton"
            style={{top: '0', left: '0'}}
            onClick={() => playGame(choicesList[0])}
          >
            <ChoiceImage src={choicesList[0].imageUrl} alt="rock" />
          </ChoiceButton>

          {/* Scissors */}
          <ChoiceButton
            data-testid="scissorsButton"
            style={{top: '0', right: '0'}}
            onClick={() => playGame(choicesList[1])}
          >
            <ChoiceImage src={choicesList[1].imageUrl} alt="scissors" />
          </ChoiceButton>

          {/* Paper */}
          <ChoiceButton
            data-testid="paperButton"
            style={{
              bottom: '0',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
            onClick={() => playGame(choicesList[2])}
          >
            <ChoiceImage src={choicesList[2].imageUrl} alt="paper" />
          </ChoiceButton>
        </ChoicesContainer>
      ) : (
        <ResultView>
          <ResultRow>
            <ResultItem>
              <p>YOU</p>
              <ChoiceImage src={userChoice.imageUrl} alt="your choice" />
            </ResultItem>

            <ResultItem>
              <p>OPPONENT</p>
              <ChoiceImage
                src={opponentChoice.imageUrl}
                alt="opponent choice"
              />
            </ResultItem>
          </ResultRow>

          <ResultText>{resultText}</ResultText>
          <PlayAgainButton onClick={onPlayAgain}>PLAY AGAIN</PlayAgainButton>
        </ResultView>
      )}

      {/* RULES */}
      <Popup modal trigger={<RulesButton>RULES</RulesButton>}>
        {close => (
          <RulesPopup>
            <CloseButton onClick={close}>
              <RiCloseLine size={20} />
            </CloseButton>
            <RulesImage
              src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
              alt="rules"
            />
          </RulesPopup>
        )}
      </Popup>
    </AppContainer>
  )
}

export default RockPaperScissors

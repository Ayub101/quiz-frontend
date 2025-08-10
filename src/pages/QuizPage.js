import React from 'react'
import '../css/Quiz.css'
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash ,faTrophy,faTimesCircle} from '@fortawesome/free-solid-svg-icons';
// function Looper({options}) {
//     const keys = [...Array(options.length).keys()];
//     console.log(options);
//     return (
       
        

//     //   <div>
//     //     {keys.map((item) => (
//     //       <div key={item}>{children}</div>
//     //     ))}
//     //   </div>
//     );
//   }
const QuizPage = () => {
    const [quizData,setQuiz] = useState([
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: "Paris"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: "Mars"
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: "Leonardo da Vinci"
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correct: "Pacific Ocean"
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                options: ["Gold", "Silver", "Oxygen", "Iron"],
                correct: "Oxygen"
            }
    ]);
    const [quizAnswers,setQuizAnswers]  = useState([])
    const [isNone,seIsNone] = useState(true);
    const [selected,setSelected] = useState(null);
    const [score,setScore] = useState(0);
    const [showResult,setShowResult] = useState(false)
    const [currentQuestion,setCurrentQuestion] = useState(0)
    const keys = [...Array(quizData[currentQuestion].options.length).keys()];
    // const quizData = [
    //     {
    //         question: "What is the capital of France?",
    //         options: ["London", "Berlin", "Paris", "Madrid"],
    //         correct: 2
    //     },
    //     {
    //         question: "Which planet is known as the Red Planet?",
    //         options: ["Venus", "Mars", "Jupiter", "Saturn"],
    //         correct: 1
    //     },
    //     {
    //         question: "Who painted the Mona Lisa?",
    //         options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    //         correct: 2
    //     },
    //     {
    //         question: "What is the largest ocean on Earth?",
    //         options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    //         correct: 3
    //     },
    //     {
    //         question: "Which element has the chemical symbol 'O'?",
    //         options: ["Gold", "Silver", "Oxygen", "Iron"],
    //         correct: 2
    //     }
    // ];
    const buttonStyle = {
        display:isNone?'none':'block',
        marginTop: '10px',
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
      };
    const RestartQuiz = ()=>{
        setShowResult(false)
        setQuizAnswers([])
        seIsNone(true)
        setSelected(null)
        setScore(0)
        setCurrentQuestion(0)

    }
    const Result = ()=>{

        return(
            <div className="results">
                    <div className="result-icon">
                    {/* <FontAwesomeIcon icon="envelope" /> */}
                        <FontAwesomeIcon icon={score > quizData.length / 2?faTrophy:faTimesCircle} color= {`${score > quizData.length / 2 ? 'green' : 'red'}`} />
                        {/* <i className={`fas +${score > quizData.length / 2 ? 'fa-trophy text-success' : 'fa-times-circle text-danger'}`}></i> */}
                    </div>
                    <div className="score">Your score: {score}/{quizData.length}</div>
                    <p>{score > quizData.length / 2 ? 'Great job!' : 'Better luck next time!'}</p>
                    <button className="btn btn-primary" onClick={RestartQuiz}>Restart Quiz</button>
                </div>
                
        )
    }
    const calculateScore=()=>{
        let calScore=0
        //if(quizAnswers.length == quizData.length){
            for(let i=0;i<quizData.length;i++){
                if(quizAnswers[i].answer == quizData[i].correct){
                    calScore++;
                }
            //}
            
        }
        setScore(calScore)
        //console.log(score)
        setShowResult(true)

     }
    const handleNext = ()=>{
        setSelected(null)
        if(currentQuestion < quizData.length-1){
            //console.log(quizAnswers);
            setCurrentQuestion(currentQuestion+1);

        }else{
            calculateScore();
        }
        
    }   
    const isSelected=(index)=>{
        if(selected==null){
            return false
        }
        if(selected === index){
            return true;
        }
    }

  return (
    <div className="container">
    {showResult?
    <Result/>:
    <div className="quiz-container" id="quiz">
        <div className="quiz-header">
            <h2>Interactive Quiz</h2>
            {/* <div className="progress">
                <div className="progress-bar" role="progressbar" style={{width:0}} aria-valuenow="0" aria-valuemin="0"
                    aria-valuemax="100"></div>
            </div> */}
        </div>
        <div id="question-container">
            <p className="question" >{quizData[currentQuestion].question}</p>
            <div className="options" >
                        
                {keys.map((index) => { 
                    return (
                    <button key = {`${currentQuestion}-${index}`} className= {`option ${isSelected(index)?'selected':''}`}
                            onClick={()=>{
                                seIsNone(false)
                                setSelected(index)
                                setQuizAnswers(quizAnswers.filter((answer)=>(answer.id!=currentQuestion)))
                                setQuizAnswers([...quizAnswers,{"id":currentQuestion,'answer':quizData[currentQuestion].options[index]}])
                                //console.log(index)
                            }} >
                        {quizData[currentQuestion].options[index]}
                    </button>
                    )
                })}
                        
            </div>
        </div>
        <div className="quiz-footer">
            {/* <div className="timer" id="timer">Time: 30s</div> */}
            <button className="btn btn-primary" style={buttonStyle} onClick={handleNext}>Next</button>
        </div>
    </div>
    }
</div>
  )
}

export default QuizPage
import { useState } from "react";
import Result from "./result";

function Quiz(){
    const questionBank = [
        {
            question:"Bakit napapanot ako?",
            options: ["Naistress sa course","Naistress sa life","Wala ng pera","All of the Above"],
            answer:"All of the Above",
        },
        {
            question:"Bakit nahulog si juan sa kanal?",
            options: ["Hindi marunong tumingin sa daan","Makulit na bata","Natamaan ng ebike","All of the Above"],
            answer:"All of the Above",
        },
        {
            question:"Bakit ka nagCpE?",
            options: 
            [
                "Para makatulong sa kapwa",
                "Para sa 6-figure",
                "Para maging engr.",
                "Magandang pakinggan"
            ],
            answer:"Para makatulong sa kapwa",
        },
    ];

    const initialAnswers = [null, null, null];
     
    const [userAnswers, setUserAnswers] = useState(initialAnswers);
    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [isQuizFinished, setIsQuizFinished] = useState(false);

    const selectedAnswer = userAnswers[currentQuestion];

    function handleSelectOption(option){
       const newUserAnswers = [...userAnswers];
       newUserAnswers[currentQuestion] = option;

       setUserAnswers(newUserAnswers);
    }
    function goToNext(){
      if  (currentQuestion === questionBank.length - 1){
       setIsQuizFinished(true);
    }else {
        setCurrentQuestion(currentQuestion + 1);
    }
  }
    function goToPrev(){
      if (currentQuestion > 0 ){
         setCurrentQuestion(currentQuestion - 1);
      } 
    }
    function restartQuiz(){
        setUserAnswers (initialAnswers);
        setCurrentQuestion (0);
        setIsQuizFinished(false);
    }

    if(isQuizFinished){
        return<Result userAnswers = {userAnswers} questionBank = {questionBank} restartQuiz = {restartQuiz}/>
    }

    return(
    <div>
        <h2>Question {currentQuestion + 1} </h2>
        <p className="question">{questionBank[currentQuestion].question} </p>
        
        {questionBank[currentQuestion].options.map((option) => (
            <button className={"option" + (selectedAnswer === option ? " selected" : "")} onClick = {() => handleSelectOption(option)}>
             {" "}
             {option}{" "}
            </button>
        ))}
          
        <div className="nav-buttons">
            <button onClick={goToPrev} disabled = {currentQuestion === 0}>Previous </button>
            <button onClick={goToNext} disabled = {!selectedAnswer}>  
                {currentQuestion === questionBank.length - 1 ? "Finish Quiz" : "Next"}
             </button>
        </div>
    </div>
    );
}

export default Quiz
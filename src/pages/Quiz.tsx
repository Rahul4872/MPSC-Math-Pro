import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

const quizQuestions = [
  {
    id: 1,
    question: "एका वस्तूची किंमत 20% ने वाढवली आणि नंतर 20% ने कमी केली, तर मूळ किंमतीत काय फरक पडेल?",
    options: ["कोणताही फरक नाही", "4% वाढ", "4% घट", "10% घट"],
    correctAnswer: 2, // index of correct option
    explanation: <>जेव्हा एखादी किंमत x% ने वाढवली जाते आणि नंतर x% ने कमी केली जाते, तेव्हा नेहमी (x<sup>2</sup>)/100 % ची घट होते. येथे x = 20, म्हणून (20<sup>2</sup>)/100 = 400 ÷ 100 = 4% घट.</>
  },
  {
    id: 2,
    question: "12 माणसे एक काम 20 दिवसात करतात, तर तेच काम 15 माणसे किती दिवसात करतील?",
    options: ["18 दिवस", "16 दिवस", "15 दिवस", "25 दिवस"],
    correctAnswer: 1,
    explanation: "M1 × D1 = M2 × D2 सूत्रानुसार: 12 × 20 = 15 × D2. म्हणून D2 = (12 × 20) ÷ 15 = 240 ÷ 15 = 16 दिवस."
  },
  {
    id: 3,
    question: "एका वर्गातील 30 विद्यार्थ्यांचे सरासरी वय 15 वर्षे आहे. शिक्षकाचे वय मिळवल्यास सरासरी 1 ने वाढते. तर शिक्षकाचे वय किती?",
    options: ["45 वर्षे", "46 वर्षे", "31 वर्षे", "30 वर्षे"],
    correctAnswer: 1,
    explanation: "30 विद्यार्थ्यांच्या वयाची बेरीज = 30 × 15 = 450. शिक्षक मिळून 31 जणांची सरासरी 16 झाली. 31 × 16 = 496. शिक्षकाचे वय = 496 − 450 = 46 वर्षे."
  }
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion) / quizQuestions.length) * 100;

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto mt-10">
        <Card className="text-center p-6">
          <CardHeader>
            <CardTitle className="text-3xl">निकाल (Result)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-6xl font-bold text-blue-600">
              {score} ÷ {quizQuestions.length}
            </div>
            <p className="text-lg text-slate-600">
              {score === quizQuestions.length 
                ? "उत्कृष्ट! तुमची तयारी खूप छान आहे." 
                : "चांगला प्रयत्न! अधिक सरावाची गरज आहे."}
            </p>
            <Button onClick={resetQuiz} size="lg" className="mt-4">
              पुन्हा सराव करा
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">सराव परीक्षा (Mock Test)</h2>
        <div className="flex items-center justify-between mt-4 mb-2 text-sm font-medium text-slate-500">
          <span>प्रश्न {currentQuestion + 1} ÷ {quizQuestions.length}</span>
          <span>गुण: {score}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="mt-8 shadow-md border-slate-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl leading-relaxed">
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {question.options.map((option, index) => {
            let buttonClass = "w-full justify-start text-left h-auto py-4 px-6 text-base whitespace-normal";
            let variant: "default" | "outline" | "secondary" | "ghost" = "outline";
            
            if (isAnswered) {
              if (index === question.correctAnswer) {
                buttonClass += " bg-green-50 border-green-500 text-green-700 hover:bg-green-50 hover:text-green-700";
                variant = "outline";
              } else if (index === selectedOption) {
                buttonClass += " bg-red-50 border-red-500 text-red-700 hover:bg-red-50 hover:text-red-700";
                variant = "outline";
              } else {
                buttonClass += " opacity-50";
              }
            } else if (selectedOption === index) {
              buttonClass += " ring-2 ring-blue-600 bg-blue-50";
            }

            return (
              <Button
                key={index}
                variant={variant}
                className={buttonClass}
                onClick={() => handleOptionSelect(index)}
              >
                <div className="flex items-center justify-between w-full">
                  <span>{option}</span>
                  {isAnswered && index === question.correctAnswer && <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />}
                  {isAnswered && index === selectedOption && index !== question.correctAnswer && <XCircle className="w-5 h-5 text-red-600 shrink-0" />}
                </div>
              </Button>
            );
          })}

          {isAnswered && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 flex gap-3">
              <AlertCircle className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-900">स्पष्टीकरण (Explanation):</h4>
                <p className="text-blue-800 mt-1 text-sm leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end pt-4 border-t">
          <Button 
            onClick={handleNext} 
            disabled={!isAnswered}
            size="lg"
          >
            {currentQuestion === quizQuestions.length - 1 ? "निकाल पहा" : "पुढील प्रश्न"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

import { useState } from "react";

function useQuestionnaire(questions) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});

    // Menyimpan jawaban
    const answerQuestion = (questionId, answer) => {
        setAnswers((previousAnswers) => ({
            ...previousAnswers,
            [questionId]: answer,
        }));
    };

    // Berpindah ke pertanyaan berikutnya
    const goToNext = () => {
        setCurrentIndex((previousIndex) =>
            Math.min(previousIndex + 1, questions.length - 1),
        );
    };

    // Kembali ke pertanyaan sebelumnya
    const goToPrevious = () => {
        setCurrentIndex((previousIndex) => Math.max(previousIndex - 1, 0));
    };

    const currentQuestion = questions[currentIndex];

    // Menghitung progress
    const progress = ((currentIndex + 1) / questions.length) * 100;

    // Memeriksa apakah pertanyaan sudah dijawab
    const currentAnswer = answers[currentQuestion.id] || "";

    const isAnswered =
        currentQuestion.type === "choice"
            ? currentAnswer !== ""
            : currentAnswer.trim().length > 0;

    return {
        currentIndex,
        currentQuestion,
        answers,
        currentAnswer,
        progress,
        isAnswered,
        totalQuestions: questions.length,
        answerQuestion,
        goToNext,
        goToPrevious,
    };
}

export default useQuestionnaire;

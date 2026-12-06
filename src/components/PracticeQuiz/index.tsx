import React, {useEffect, useState} from 'react';
import f60Questions, {type PracticeQuestion} from '@site/src/data/fdnyF60Practice';

import styles from './practice-quiz.module.css';

type PracticeMode = 'all' | 'wrong';

type PracticeQuizProps = {
  questions?: PracticeQuestion[];
  examKey?: string;
};

export default function PracticeQuiz({
  questions = f60Questions,
  examKey = 'fdny-f60',
}: PracticeQuizProps) {
  const wrongQuestionsStorageKey = `electrician-docs:${examKey}:wrong-questions:v1`;
  const progressStorageKey = `electrician-docs:${examKey}:practice-progress:v1`;
  const sections = [...new Set(questions.map((question) => question.section))];
  const [wrongQuestionIds, setWrongQuestionIds] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [selectedSection, setSelectedSection] = useState('All topics');
  const [mode, setMode] = useState<PracticeMode>('all');
  const [sessionQuestions, setSessionQuestions] = useState<PracticeQuestion[]>(questions);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(wrongQuestionsStorageKey);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      const validIds = new Set(questions.map((question) => question.id));
      setWrongQuestionIds(
        Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id)) : [],
      );
    } catch {
      setWrongQuestionIds([]);
    }

    try {
      const storedProgress = window.localStorage.getItem(progressStorageKey);
      const parsedProgress: unknown = storedProgress ? JSON.parse(storedProgress) : null;
      if (parsedProgress && typeof parsedProgress === 'object') {
        const progress = parsedProgress as {
          mode?: unknown;
          selectedSection?: unknown;
          questionIds?: unknown;
          questionIndex?: unknown;
          selectedOption?: unknown;
          correctCount?: unknown;
          completed?: unknown;
        };
        const validIds = new Set(questions.map((question) => question.id));
        if (Array.isArray(progress.questionIds)) {
          const restoredQuestions = progress.questionIds
            .filter((id): id is string => typeof id === 'string' && validIds.has(id))
            .map((id) => questions.find((question) => question.id === id)!)
            .filter(Boolean);
          setSessionQuestions(restoredQuestions);
          setMode(progress.mode === 'wrong' ? 'wrong' : 'all');

          if (
            progress.selectedSection === 'All topics' ||
            (typeof progress.selectedSection === 'string' && questions.some((question) => question.section === progress.selectedSection))
          ) {
            setSelectedSection(progress.selectedSection as string);
          }

          const maxIndex = Math.max(0, restoredQuestions.length - 1);
          const restoredIndex = typeof progress.questionIndex === 'number' && Number.isInteger(progress.questionIndex)
            ? Math.min(Math.max(progress.questionIndex, 0), maxIndex)
            : 0;
          setQuestionIndex(restoredIndex);

          const currentQuestion = restoredQuestions[restoredIndex];
          setSelectedOption(
            typeof progress.selectedOption === 'number' &&
              Number.isInteger(progress.selectedOption) &&
              progress.selectedOption >= 0 &&
              progress.selectedOption < (currentQuestion?.options.length ?? 0)
              ? progress.selectedOption
              : null,
          );
          setCorrectCount(
            typeof progress.correctCount === 'number' && Number.isFinite(progress.correctCount)
              ? Math.max(0, Math.floor(progress.correctCount))
              : 0,
          );
          setCompleted(progress.completed === true);
        }
      }
    } catch {
      // Ignore invalid saved progress and start a fresh practice session.
    } finally {
      setStorageReady(true);
    }
  }, [progressStorageKey, questions, wrongQuestionsStorageKey]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(wrongQuestionsStorageKey, JSON.stringify(wrongQuestionIds));
    } catch {
      // Practice still works if this browser blocks local storage.
    }
  }, [storageReady, wrongQuestionIds]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(
        progressStorageKey,
        JSON.stringify({
          mode,
          selectedSection,
          questionIds: sessionQuestions.map((question) => question.id),
          questionIndex,
          selectedOption,
          correctCount,
          completed,
        }),
      );
    } catch {
      // Practice still works if this browser blocks local storage.
    }
  }, [
    completed,
    correctCount,
    mode,
    progressStorageKey,
    questionIndex,
    selectedOption,
    selectedSection,
    sessionQuestions,
    storageReady,
  ]);

  function startPractice(nextMode: PracticeMode, section = selectedSection) {
    const pool = questions.filter((question) => {
      const matchesSection = section === 'All topics' || question.section === section;
      const matchesMode = nextMode === 'all' || wrongQuestionIds.includes(question.id);
      return matchesSection && matchesMode;
    });

    setMode(nextMode);
    setSessionQuestions(pool);
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setCompleted(false);
  }

  function restartSession() {
    startPractice(mode);
  }

  function goToNextQuestion() {
    if (questionIndex === sessionQuestions.length - 1) {
      setCompleted(true);
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedOption(null);
  }

  const wrongCount = wrongQuestionIds.length;
  const wrongCountForSection = selectedSection === 'All topics'
    ? wrongCount
    : questions.filter((question) => question.section === selectedSection && wrongQuestionIds.includes(question.id)).length;

  if (sessionQuestions.length === 0) {
    return (
      <section className={styles.practice} aria-labelledby="wrong-questions-empty-title">
        <div className={styles.controls}>
          <label className={styles.topicControl}>
            <span>Topic</span>
            <select
              onChange={(event) => {
                setSelectedSection(event.target.value);
                startPractice('all', event.target.value);
              }}
              value={selectedSection}>
              <option>All topics</option>
              {sections.map((section) => <option key={section}>{section}</option>)}
            </select>
          </label>
          <button className="button button--secondary" onClick={() => startPractice('all')} type="button">
            Practice all questions
          </button>
        </div>
        <div className={styles.emptyState}>
          <h2 id="wrong-questions-empty-title">No wrong questions to practice yet</h2>
          <p>
            {wrongCount === 0
              ? 'Missed questions will be saved here. Practice all questions to get started.'
              : 'There are no saved wrong questions in this topic. Choose another topic or practice all questions.'}
          </p>
        </div>
      </section>
    );
  }

  if (completed) {
    return (
      <section className={styles.practice} aria-labelledby="practice-complete-title">
        <div className={styles.completion}>
          <p className={styles.eyebrow}>{mode === 'wrong' ? 'Wrong-question practice' : 'Guided practice'}</p>
          <h2 id="practice-complete-title">You finished this practice set.</h2>
          <p>
            You answered <strong>{correctCount} of {sessionQuestions.length}</strong> correctly.
            {mode === 'wrong' ? ' Correctly reviewed questions were removed from your active wrong-question list.' : ' Any missed questions were saved for review.'}
          </p>
          <div className={styles.actions}>
            <button className="button button--primary" onClick={() => startPractice('all')} type="button">
              Practice all questions
            </button>
            <button
              className="button button--secondary"
              disabled={wrongCountForSection === 0}
              onClick={() => startPractice('wrong')}
              type="button">
              Practice wrong questions ({wrongCountForSection})
            </button>
          </div>
        </div>
      </section>
    );
  }

  const question = sessionQuestions[questionIndex];
  const isCorrect = selectedOption === question.answerIndex;

  return (
    <section className={styles.practice} aria-labelledby="practice-question-title">
      <div className={styles.controls}>
        <label className={styles.topicControl}>
          <span>Topic</span>
          <select
            onChange={(event) => {
              const section = event.target.value;
              setSelectedSection(section);
              startPractice('all', section);
            }}
            value={selectedSection}>
            <option>All topics</option>
            {sections.map((section) => <option key={section}>{section}</option>)}
          </select>
        </label>
        <button
          className={mode === 'all' ? 'button button--primary' : 'button button--secondary'}
          onClick={() => startPractice('all')}
          type="button">
          All questions ({selectedSection === 'All topics' ? questions.length : questions.filter((item) => item.section === selectedSection).length})
        </button>
        <button
          className={mode === 'wrong' ? 'button button--primary' : 'button button--secondary'}
          disabled={wrongCountForSection === 0}
          onClick={() => startPractice('wrong')}
          type="button">
          Wrong questions ({wrongCountForSection})
        </button>
        <button
          className="button button--secondary"
          disabled={wrongCount === 0}
          onClick={() => setWrongQuestionIds([])}
          type="button">
          Clear wrong questions
        </button>
      </div>

      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{question.section} · {mode === 'wrong' ? 'Wrong-question practice' : 'Guided practice'}</p>
          <h2 id="practice-question-title">Question {question.number}</h2>
        </div>
        <span className={styles.progressLabel}>{questionIndex + 1} of {sessionQuestions.length}</span>
      </div>

      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Practice progress"
        aria-valuemin={1}
        aria-valuemax={sessionQuestions.length}
        aria-valuenow={questionIndex + 1}>
        <span style={{width: `${((questionIndex + 1) / sessionQuestions.length) * 100}%`}} />
      </div>

      <p className={styles.prompt}>{question.prompt}</p>

      <div className={styles.options} role="group" aria-label="Answer choices">
        {question.options.map((option, optionIndex) => {
          const checked = selectedOption === optionIndex;
          const isAnswer = optionIndex === question.answerIndex;
          const optionClass = selectedOption !== null && isAnswer
            ? styles.correct
            : selectedOption !== null && checked
              ? styles.incorrect
              : '';

          return (
            <label className={`${styles.option} ${optionClass}`} key={option}>
              <input
                checked={checked}
                disabled={selectedOption !== null}
                name={`${examKey}-question-${question.id}`}
                onChange={() => {
                  setSelectedOption(optionIndex);
                  if (optionIndex === question.answerIndex) {
                    setCorrectCount((count) => count + 1);
                    if (mode === 'wrong') {
                      setWrongQuestionIds((current) => current.filter((id) => id !== question.id));
                    }
                  } else {
                    setWrongQuestionIds((current) => current.includes(question.id) ? current : [...current, question.id]);
                  }
                }}
                type="radio"
              />
              <span className={styles.letter}>{String.fromCharCode(65 + optionIndex)}.</span>
              <span>{option}</span>
            </label>
          );
        })}
      </div>

      {selectedOption !== null && (
        <div
          className={`${styles.feedback} ${isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect}`}
          role="status"
          aria-live="polite">
          <strong>{isCorrect ? 'Correct!' : 'Not quite.'}</strong>
          {!isCorrect && (
            <p className={styles.correctAnswer}>
              Correct answer: {String.fromCharCode(65 + question.answerIndex)}. {question.options[question.answerIndex]}
            </p>
          )}
          <p>{question.explanation}</p>
        </div>
      )}

      <div className={styles.actions}>
        {selectedOption !== null ? (
          <button className="button button--primary" onClick={goToNextQuestion} type="button">
            {questionIndex === sessionQuestions.length - 1 ? 'Finish practice' : 'Next question'}
          </button>
        ) : (
          <span className={styles.hint}>Choose an answer to see immediate feedback.</span>
        )}
        <button className="button button--secondary" onClick={restartSession} type="button">
          Restart this set
        </button>
      </div>

      <p className={styles.storageNote}>
        Your practice progress and wrong answers are saved in this browser. Active wrong questions: {wrongCount}.
      </p>
    </section>
  );
}

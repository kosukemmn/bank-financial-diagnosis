import { useMemo, useState } from "react";
import { answerOptions, surveyQuestions } from "@/data/surveyQuestions";
import type { SurveyAnswer } from "@/types";

const QUESTIONS_PER_PAGE = 3;

export function SurveyQuestionCard({
  answers,
  onChange
}: {
  answers: SurveyAnswer[];
  onChange: (answers: SurveyAnswer[]) => void;
}) {
  const [page, setPage] = useState(0);
  const [reviewing, setReviewing] = useState(false);
  const pageCount = Math.ceil(surveyQuestions.length / QUESTIONS_PER_PAGE);
  const currentQuestions = useMemo(
    () => surveyQuestions.slice(page * QUESTIONS_PER_PAGE, page * QUESTIONS_PER_PAGE + QUESTIONS_PER_PAGE),
    [page]
  );
  const answeredCount = surveyQuestions.filter((question) => answers.some((answer) => answer.questionId === question.id)).length;
  const complete = answeredCount >= surveyQuestions.length;
  const showComplete = complete && !reviewing;
  const currentPageComplete = currentQuestions.every((question) => answers.some((answer) => answer.questionId === question.id));
  const progress = Math.round((answeredCount / surveyQuestions.length) * 100);

  function selectedScore(questionId: string) {
    return answers.find((answer) => answer.questionId === questionId)?.score;
  }

  function selectAnswer(questionId: string, label: string, score: number) {
    const question = surveyQuestions.find((item) => item.id === questionId);
    if (!question) return;
    const next = answers.filter((answer) => answer.questionId !== questionId);
    next.push({ questionId, category: question.category, answerLabel: label, score });
    onChange(next.sort((a, b) => surveyQuestions.findIndex((q) => q.id === a.questionId) - surveyQuestions.findIndex((q) => q.id === b.questionId)));
  }

  function goNext() {
    if (!currentPageComplete) return;
    if (page === pageCount - 1) {
      setReviewing(false);
      return;
    }
    setPage((current) => Math.min(current + 1, pageCount - 1));
  }

  function goBack() {
    setPage((current) => Math.max(current - 1, 0));
  }

  function startReview() {
    setPage(0);
    setReviewing(true);
  }

  if (showComplete) {
    const total = answers.reduce((sum, answer) => sum + answer.score, 0);
    return (
      <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold text-bank">回答済み 15 / 15</p>
        <h2 className="mt-2 text-2xl font-bold">経営数字の見える化アンケートは完了しました</h2>
        <p className="mt-3 text-lg text-muted">
          合計 {total} / 75点、100点換算で {Math.round((total / 75) * 100)}点です。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={startReview} className="rounded-md bg-bank px-5 py-3 font-bold text-white">
            回答を確認・修正する
          </button>
          <button type="button" onClick={() => { onChange([]); setPage(0); setReviewing(false); }} className="rounded-md bg-white px-5 py-3 font-bold text-bank ring-1 ring-bank">
            最初から回答
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-bank">ページ {page + 1} / {pageCount}</p>
          <p className="text-sm text-muted">回答済み {answeredCount} / {surveyQuestions.length}</p>
        </div>
        <div className="h-2 flex-1 rounded-full bg-slate-100 md:max-w-md">
          <div className="h-2 rounded-full bg-bank" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mt-6 grid gap-7">
        {currentQuestions.map((question, index) => (
          <section key={question.id} className="rounded-md border border-slate-100 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-muted">Q{page * QUESTIONS_PER_PAGE + index + 1}</p>
            <h2 className="mt-2 text-xl font-bold leading-8">{question.text}</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {answerOptions.map((option) => {
                const selected = selectedScore(question.id) === option.score;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => selectAnswer(question.id, option.label, option.score)}
                    className={`rounded-md border px-5 py-4 text-left font-bold transition ${
                      selected
                        ? "border-bank bg-bank text-white shadow-sm"
                        : "border-slate-200 bg-white text-ink hover:border-bank hover:bg-bankLight"
                    }`}
                  >
                    {option.label}
                    <span className={`block pt-1 text-sm font-semibold ${selected ? "text-white/85" : "text-muted"}`}>{option.score}点</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={goBack} disabled={page === 0} className="rounded-md bg-slate-100 px-5 py-3 font-bold text-ink disabled:opacity-40">
          戻る
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={!currentPageComplete}
          className="rounded-md bg-bank px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {page === pageCount - 1 ? "完了" : "次の3問へ"}
        </button>
      </div>
    </div>
  );
}

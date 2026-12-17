import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  RotateCcw,
  Wifi,
  WifiOff,
  XCircle,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  STUDY_RESOURCES,
  type StudyResource,
} from '../data/featuresData';
import { trackPdfDownload } from '../utils/analytics';

const CATEGORIES: Array<'All' | StudyResource['category']> = [
  'All',
  'WASSCE/WAEC',
  'CRITISAP',
  'CEMP',
  'Giveaway Charity',
  'MPP / PIB',
];

export default function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | StudyResource['category']>('All');
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Interactive Quiz State
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const filteredResources =
    selectedCategory === 'All'
      ? STUDY_RESOURCES
      : STUDY_RESOURCES.filter((r) => r.category === selectedCategory);

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E5DDD0] bg-[#F2EDE4]/60 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#155E4B]/20 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#155E4B]">
                <BookOpen className="h-3.5 w-3.5 text-[#C86D2D]" />
                Student Learning Hub &amp; Toolkits
              </div>
              <div
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold ${
                  isOnline
                    ? 'border-[#155E4B]/20 bg-[#E3F1EC] text-[#155E4B]'
                    : 'border-[#C86D2D]/30 bg-[#FBF0DA] text-[#C86D2D]'
                }`}
              >
                {isOnline ? (
                  <>
                    <Wifi className="h-3.5 w-3.5" />
                    Offline Study Mode Ready
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3.5 w-3.5" />
                    Offline Mode Active — Quiz &amp; Cached PDFs Available
                  </>
                )}
              </div>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#0D2B24] sm:text-5xl">
              Resources, Study Packs &amp; Practice Quiz
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0D2B24]/80 sm:text-lg">
              Explore program resources and free study packs across our WASSCE/WAEC Tutorial
              Program, CRITISAP, CEMP, Giveaway Charity Program, and MPP through PIB—then test
              your analytical reasoning with our interactive 5-question practice challenge.
            </p>
          </div>
        </div>
      </section>

      {/* Downloadable Study Resources */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DDD0] pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C86D2D]">
                Free Downloads
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#0D2B24]">
                REO-LIBERIA Resource Library
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-[#0D2B24] text-white'
                      : 'border border-[#E5DDD0] bg-white text-[#0D2B24]/80 hover:bg-[#F2EDE4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredResources.map((resource) => (
              <article
                key={resource.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs transition hover:border-[#155E4B]/40 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-[#E3F1EC] px-2.5 py-1 text-xs font-semibold text-[#155E4B]">
                      {resource.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#0D2B24]/60">
                      <FileText className="h-3.5 w-3.5 text-[#C86D2D]" />
                      {resource.pages}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-[#0D2B24]">
                    {resource.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0D2B24]/75">
                    {resource.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#E5DDD0] pt-4 text-xs text-[#0D2B24]/80">
                    {resource.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#155E4B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD0] pt-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C86D2D]">
                    {resource.format}
                  </span>
                  <div className="flex items-center gap-2">
                    {resource.pdfUrl && resource.filename ? (
                      <>
                        <a
                          href={resource.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-3.5 py-2.5 text-xs font-semibold text-[#0D2B24] transition hover:border-[#155E4B]/40 hover:bg-[#E3F1EC]"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[#155E4B]" />
                          Preview
                        </a>
                        <a
                          href={resource.pdfUrl}
                          download={resource.filename}
                          onClick={() => trackPdfDownload(resource.title)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D2B24]"
                        >
                          <Download className="h-4 w-4" />
                          Download PDF
                        </a>
                      </>
                    ) : (
                      <>
                        <Link
                          to={`/program?selected=${resource.programId}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-3.5 py-2.5 text-xs font-semibold text-[#0D2B24] transition hover:border-[#155E4B]/40 hover:bg-[#E3F1EC]"
                        >
                          Program Details
                          <ArrowRight className="h-3.5 w-3.5 text-[#155E4B]" />
                        </Link>
                        <Link
                          to={`/contact?program=${resource.programId}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D2B24]"
                        >
                          Get Involved
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Critical Thinking & WASSCE Mini-Quiz */}
      <section className="border-t border-[#E5DDD0] bg-[#0D2B24] bg-dark-grid py-16 text-white lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E09F3E]/15 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#E09F3E]">
              <HelpCircle className="h-3.5 w-3.5" />
              Interactive Practice Challenge
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              CRITISAP &amp; WASSCE Critical Thinking Mini-Quiz
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-emerald-100/80">
              Test your logical reasoning, exam strategy, and evidence evaluation skills in 2
              minutes.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-white/15 bg-white p-6 text-[#0D2B24] shadow-2xl sm:p-9">
            {quizCompleted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E3F1EC] text-[#155E4B]">
                  <Award className="h-9 w-9" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#C86D2D]">
                  Challenge Complete
                </p>
                <h3 className="mt-2 font-serif text-3xl font-bold text-[#0D2B24]">
                  You Scored {score} out of {QUIZ_QUESTIONS.length}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#0D2B24]/75">
                  {score >= 4
                    ? 'Outstanding analytical reasoning! You are ready to excel in our CRITISAP debate clinics and WASSCE tutorial cohorts.'
                    : 'Great effort! Joining a REO-LIBERIA CRITISAP or WASSCE tutorial cohort will sharpen your reasoning and exam confidence.'}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-5 py-2.5 text-sm font-semibold text-[#0D2B24] transition hover:bg-[#F2EDE4]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Try Again
                  </button>
                  <Link
                    to="/contact?tab=register&program=critisap"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#155E4B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D2B24]"
                  >
                    Enroll in CRITISAP Cohort
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD0] pb-4">
                  <span className="rounded-md bg-[#FBF0DA] px-2.5 py-1 font-mono text-xs font-semibold text-[#C86D2D]">
                    {currentQuestion.topic}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0D2B24]/70">
                    Question {questionIndex + 1} of {QUIZ_QUESTIONS.length} • Score: {score}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-[#0D2B24] sm:text-2xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    let styleClass =
                      'border-[#E5DDD0] bg-[#FBF9F5] text-[#0D2B24] hover:border-[#155E4B]/50 hover:bg-[#E3F1EC]/50';

                    if (selectedOption !== null) {
                      if (isCorrect) {
                        styleClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                      } else if (isSelected && !isCorrect) {
                        styleClass = 'border-red-500 bg-red-50 text-red-950';
                      } else {
                        styleClass = 'border-[#E5DDD0] bg-[#FBF9F5]/60 text-[#0D2B24]/50';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={selectedOption !== null}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition ${styleClass}`}
                      >
                        <span>{option}</span>
                        {selectedOption !== null && isCorrect && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        )}
                        {selectedOption !== null && isSelected && !isCorrect && (
                          <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-6 rounded-2xl border border-[#155E4B]/20 bg-[#E3F1EC]/60 p-4 text-sm text-[#0D2B24]">
                    <p className="font-semibold text-[#155E4B]">
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Correct!'
                        : 'Good try — here is the key insight:'}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#0D2B24]/85">
                      {currentQuestion.explanation}
                    </p>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0D2B24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#155E4B]"
                      >
                        {questionIndex + 1 < QUIZ_QUESTIONS.length
                          ? 'Next Question'
                          : 'View My Score'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

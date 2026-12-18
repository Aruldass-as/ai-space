import { Component, computed, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type AssessmentQuestion =
  | {
      id: number;
      type: 'mcq';
      title: string;
      options: string[];
      answer: number;
    }
  | {
      id: number;
      type: 'code';
      title: string;
      starter: string;
      expectedLog: string;
    };

@Component({
  selector: 'lib-assessment',
  imports: [RouterLink],
  templateUrl: './assessment.html',
  styleUrl: './assessment.css',
})
export class Assessment implements OnInit, OnDestroy {
  protected readonly questions: AssessmentQuestion[] = [
    {
      id: 1,
      type: 'mcq',
      title:
        'Which TypeScript utility type constructs a type with all properties of Type set to optional?',
      options: [
        'Required<Type>',
        'Partial<Type>',
        'Readonly<Type>',
        'Pick<Type, Keys>',
      ],
      answer: 1,
    },
    {
      id: 2,
      type: 'mcq',
      title:
        'What is the return type of an async function in TypeScript that returns a number?',
      options: [
        'number',
        'Promise<number>',
        'Observable<number>',
        'Async<number>',
      ],
      answer: 1,
    },
    {
      id: 3,
      type: 'mcq',
      title:
        'Which HTTP status code indicates a newly created resource after a POST request?',
      options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
      answer: 1,
    },
    {
      id: 4,
      type: 'mcq',
      title:
        'In PostgreSQL, which index type is best suited for exact equality and range queries on scalar columns?',
      options: ['GIN', 'B-Tree', 'Hash', 'BRIN'],
      answer: 1,
    },
    {
      id: 5,
      type: 'mcq',
      title:
        'Which React hook is used to memoize an expensive computed value between renders?',
      options: ['useEffect', 'useCallback', 'useMemo', 'useRef'],
      answer: 2,
    },
    {
      id: 6,
      type: 'mcq',
      title:
        'Why is the unknown type preferred over any when handling untrusted API payloads?',
      options: [
        'unknown disables all runtime checks',
        'unknown forces type narrowing before property access',
        'unknown automatically parses JSON',
        'unknown compiles to a faster JavaScript primitive',
      ],
      answer: 1,
    },
    {
      id: 7,
      type: 'code',
      title:
        'Write a function sumEven(nums) that returns the sum of all even integers in an array.',
      starter:
        'function sumEven(nums) {\n  return nums.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0);\n}\n\nconsole.log(sumEven([1, 2, 3, 4, 6]));',
      expectedLog: '12',
    },
    {
      id: 8,
      type: 'code',
      title:
        'Write a function formatSlug(title) that converts a string to lowercase kebab-case.',
      starter:
        'function formatSlug(title) {\n  return title.trim().toLowerCase().replace(/\\s+/g, "-");\n}\n\nconsole.log(formatSlug("FDE Apps Assessment"));',
      expectedLog: 'fde-apps-assessment',
    },
    {
      id: 9,
      type: 'code',
      title:
        'Write a function groupByRole(users) that counts how many users share each role.',
      starter:
        'function groupByRole(users) {\n  return users.reduce((acc, u) => {\n    acc[u.role] = (acc[u.role] || 0) + 1;\n    return acc;\n  }, {});\n}\n\nconsole.log(JSON.stringify(groupByRole([{ role: "admin" }, { role: "learner" }, { role: "admin" }])));',
      expectedLog: '{"admin":2,"learner":1}',
    },
    {
      id: 10,
      type: 'code',
      title:
        'Write a function clampScore(score) that clamps a number between 0 and 100.',
      starter:
        'function clampScore(score) {\n  return Math.max(0, Math.min(100, score));\n}\n\nconsole.log(clampScore(115), clampScore(-5), clampScore(82));',
      expectedLog: '100 0 82',
    },
  ];

  protected readonly currentPage = signal(1);
  protected readonly secondsLeft = signal(25 * 60);
  protected readonly submitted = signal(false);
  protected readonly mcqAnswers = signal<Record<number, number>>({});
  protected readonly codeValues = signal<Record<number, string>>(
    Object.fromEntries(
      this.questions
        .filter(
          (
            question,
          ): question is Extract<AssessmentQuestion, { type: 'code' }> =>
            question.type === 'code',
        )
        .map((question) => [question.id, question.starter]),
    ),
  );
  protected readonly codeOutputs = signal<Record<number, string>>(
    Object.fromEntries(
      this.questions
        .filter((question) => question.type === 'code')
        .map((question) => [
          question.id,
          'Click "Run code" to view console output.',
        ]),
    ),
  );
  protected readonly codeRan = signal<Record<number, boolean>>({});

  protected readonly pageSize = 2;
  protected readonly pageQuestions = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.questions.slice(start, start + this.pageSize);
  });
  protected readonly pageNumbers = computed(() =>
    Array.from(
      { length: Math.ceil(this.questions.length / this.pageSize) },
      (_, index) => index + 1,
    ),
  );
  protected readonly paginationRange = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize + 1;
    const end = Math.min(start + this.pageSize - 1, this.questions.length);
    return `Showing ${start}–${end} of ${this.questions.length} questions`;
  });
  protected readonly timerText = computed(() => {
    const minutes = Math.floor(this.secondsLeft() / 60);
    const seconds = this.secondsLeft() % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  });
  protected readonly answeredCount = computed(() => {
    return this.questions.filter((question) =>
      question.type === 'mcq'
        ? this.mcqAnswers()[question.id] !== undefined
        : this.codeRan()[question.id],
    ).length;
  });
  protected readonly resultText = signal('Your score: 0 / 10 (0%)');

  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.timer = setInterval(() => {
      if (this.submitted() || this.secondsLeft() <= 0) {
        return;
      }
      this.secondsLeft.update((seconds) => seconds - 1);
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  protected selectAnswer(questionId: number, optionIndex: number): void {
    this.mcqAnswers.update((answers) => ({
      ...answers,
      [questionId]: optionIndex,
    }));
  }

  protected isAnswered(questionId: number): boolean {
    const question = this.questions.find((item) => item.id === questionId);
    if (!question) {
      return false;
    }
    return question.type === 'mcq'
      ? this.mcqAnswers()[questionId] !== undefined
      : this.codeRan()[questionId] === true;
  }

  protected updateCode(questionId: number, event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.codeValues.update((values) => ({ ...values, [questionId]: value }));
  }

  protected runCode(questionId: number): void {
    const question = this.questions.find((item) => item.id === questionId);
    if (!question || question.type !== 'code') {
      return;
    }

    const logs: string[] = [];
    const customConsole = {
      log: (...args: unknown[]) =>
        logs.push(
          args
            .map((arg) =>
              typeof arg === 'object' ? JSON.stringify(arg) : String(arg),
            )
            .join(' '),
        ),
    };

    let output: string;
    try {
      const fn = new Function('console', this.codeValues()[questionId] ?? '');
      fn(customConsole);
      output = logs.length ? logs.join('\n') : '(no output)';
    } catch (error) {
      output =
        error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    }

    this.codeOutputs.update((outputs) => ({
      ...outputs,
      [questionId]: output,
    }));
    this.codeRan.update((ran) => ({ ...ran, [questionId]: true }));
  }

  protected goToPage(page: number): void {
    const totalPages = this.pageNumbers().length;
    this.currentPage.set(Math.max(1, Math.min(totalPages, page)));
  }

  protected goToQuestion(questionId: number): void {
    this.goToPage(Math.floor((questionId - 1) / this.pageSize) + 1);
  }

  protected submitAssessment(): void {
    let score = 0;
    this.questions.forEach((question) => {
      if (question.type === 'mcq') {
        if (this.mcqAnswers()[question.id] === question.answer) {
          score += 1;
        }
      } else {
        this.runCode(question.id);
        if (
          (this.codeOutputs()[question.id] ?? '').trim() ===
          question.expectedLog
        ) {
          score += 1;
        }
      }
    });

    const percentage = Math.round((score / this.questions.length) * 100);
    this.resultText.set(
      `Your score: ${score} / ${this.questions.length} (${percentage}%)`,
    );
    this.submitted.set(true);
  }

  protected retakeAssessment(): void {
    this.submitted.set(false);
    this.secondsLeft.set(25 * 60);
  }
}

import type { PromptLabExample } from "@/types";

export const promptLabExamples: PromptLabExample[] = [
  {
    id: "summarize-paper",
    tab: "Summarize a paper",
    raw: "summarize this paper for me",
    analysis: [
      "Vague verb: “summarize” has no target length, audience, or format",
      "No output structure requested — result would be unstructured prose",
      "Missing context: who reads the summary and why",
      "No constraint on what to include (claims, method, results)",
    ],
    evaluation: [
      { label: "Clarity", value: "Low — intent inferred, not stated" },
      { label: "Specificity", value: "Low — no length or format" },
      { label: "Context", value: "Missing — no audience given" },
      { label: "Score", value: "3 / 10" },
    ],
    refined:
      "Summarize the attached research paper for a machine-learning engineer with 5 years of experience. Return: (1) a 3-sentence overview, (2) the core claim and how it was validated, (3) three key results with numbers, (4) two limitations the authors acknowledge. Use bullet points, under 200 words total, and do not invent details that are not in the paper.",
  },
  {
    id: "generate-sql",
    tab: "Generate SQL",
    raw: "write sql to get users",
    analysis: [
      "Ambiguous entity: which table(s)? “users” could be many shapes",
      "No columns, filters, ordering, or join requirements",
      "No dialect specified (Postgres, MySQL, SQLite)",
      "Silent defaults would produce a query the user must rewrite",
    ],
    evaluation: [
      { label: "Clarity", value: "Low — table schema unknown" },
      { label: "Specificity", value: "Low — no columns or filters" },
      { label: "Context", value: "Missing — no dialect or schema" },
      { label: "Score", value: "2 / 10" },
    ],
    refined:
      "Write a PostgreSQL query for the schema users(id, name, email, created_at, status) that returns active users who signed up in the last 30 days, ordered by created_at descending. Select id, name, and email only. Use a parameterized date filter, add an index-friendly condition on created_at, and include a one-line comment explaining each clause.",
  },
  {
    id: "debug-component",
    tab: "Debug a component",
    raw: "my react component is broken fix it",
    analysis: [
      "No error message, stack trace, or symptom described",
      "Component code or a minimal reproduction missing",
      "“Broken” could be render crash, stale state, or styling",
      "No environment details (React version, framework)",
    ],
    evaluation: [
      { label: "Clarity", value: "Low — symptom not described" },
      { label: "Specificity", value: "Low — no code provided" },
      { label: "Context", value: "Missing — no error or versions" },
      { label: "Score", value: "1 / 10" },
    ],
    refined:
      "My React 19 component throws “Cannot read properties of undefined (reading 'map')” when rendering a todo list. Relevant code: `todos.map(t => <li key={t.id}>{t.text}</li>)` where `todos` comes from `useState([])` and is set in a `useEffect` fetch. First, identify why `todos` is undefined on first render, then give me the minimal fix with an explanation of the root cause.",
  },
];

export const promptLabStages: Array<{
  key: "raw" | "analysis" | "evaluation" | "refined";
  label: string;
}> = [
  { key: "raw", label: "Raw prompt" },
  { key: "analysis", label: "Analysis" },
  { key: "evaluation", label: "Evaluation" },
  { key: "refined", label: "Refined" },
];

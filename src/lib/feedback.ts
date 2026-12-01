import { z } from "zod";

/**
 * Anonymous user-trial feedback for the SYE3104 practical exam (RoboLaunch / Anthill).
 * No names, emails or other personal data are collected.
 */

export const ROLES = ["Student", "Lecturer", "Other"] as const;
export const SETUPS = [
  "Installed it on my own machine",
  "Used the developer's machine (supervised)",
  "Watched a live demo only",
] as const;
export const OUTCOMES = ["Completed", "Partly completed", "Not completed"] as const;
export const ACCEPTANCE = ["Accept", "Accept with reservations", "Do not accept"] as const;

export const RATINGS = [
  { key: "setupEase", label: "Setting it up and launching it was easy" },
  { key: "docsClarity", label: "The quickstart and docs were clear" },
  { key: "commandUnderstood", label: "The system understood my plain-language goal" },
  { key: "dashboardUseful", label: "The dashboard made it clear what the robots and the LLM were doing" },
  { key: "trust", label: "I would trust the logged LLM decisions enough to debug a problem" },
  { key: "overall", label: "Overall, I am satisfied with the toolkit" },
] as const;

export type RatingKey = (typeof RATINGS)[number]["key"];

const rating = z.number().int().min(1).max(5);

export const feedbackSchema = z.object({
  consent: z.literal(true),
  role: z.enum(ROLES),
  setup: z.enum(SETUPS),
  task1: z.enum(OUTCOMES),
  task1Minutes: z.number().int().min(0).max(600).nullable(),
  task2: z.enum(OUTCOMES),
  task2Prompt: z.string().trim().max(500),
  ratings: z.object({
    setupEase: rating,
    docsClarity: rating,
    commandUnderstood: rating,
    dashboardUseful: rating,
    trust: rating,
    overall: rating,
  }),
  worked: z.string().trim().max(2000),
  problems: z.string().trim().max(2000),
  suggestions: z.string().trim().max(2000),
  acceptance: z.enum(ACCEPTANCE),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional(),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;
export type FeedbackRecord = Omit<FeedbackInput, "website"> & { id: string; submittedAt: string };

import fs from "fs";
import { z } from "zod";
import { tool, generateText } from "ai";
import { simpleGit } from "simple-git";
import { google } from "@ai-sdk/google";

const fileChange = z.object({
  rootDir: z.string().min(1).describe("The root directory of the file change"),
});

const commitMessageInput = z.object({
  changedText: z.string().min(1).describe("The text that was changed"),
});

const writeToMarkdown = z.object({
  file: z
    .string()
    .min(1)
    .describe("The file path to write the markdown content to"),
  content: z
    .string()
    .min(1)
    .describe("The content to write to the markdown file"),
});

type FileChange = z.infer<typeof fileChange>;
type CommitMessageInput = z.infer<typeof commitMessageInput>;
type WriteToMarkdownInput = z.infer<typeof writeToMarkdown>;

const excludesFiles = ["dist", "bun.lock"];

async function getFileChangesInDirectory({ rootDir }: FileChange) {
  const git = simpleGit(rootDir);
  const summary = await git.diffSummary();
  const diffs: { file: string; diff: string }[] = [];

  for (const file of summary.files) {
    if (excludesFiles.includes(file.file)) continue;
    const diff = await git.diff(["--", file.file]);
    diffs.push({ file: file.file, diff });
  }

  return diffs;
}

async function generateCommitMessage({ changedText }: CommitMessageInput) {
  try {
    // Prepare the request to the Gemini language model
    const responses = await generateText({
      model: google("models/gemini-2.5-flash"),
      prompt: `Generate a commit message for the following changes: ${changedText}`,
    });

    return responses.text;
  } catch (error) {
    console.error("Failed to generate commit message using Gemini", error);
    throw new Error("Failed to generate commit message");
  }
}

async function writeReviewToMarkdown({ file, content }: WriteToMarkdownInput) {
  try {
    await fs.promises.writeFile(file, content);
    return `Successfully wrote to ${file}`;
  } catch (error) {
    console.error(`Failed to write to ${file}`, error);
    return `Failed to write to ${file}`;
  }
}

export const getFileChangesInDirectoryTool = tool({
  name: "getFileChanges",
  description: "Get the changes in a directory",
  inputSchema: fileChange,
  execute: getFileChangesInDirectory,
});

export const generateCommitMessageTool = tool({
  name: "generateCommitMessage",
  description: "Generate a commit message based on file changes using Gemini",
  inputSchema: commitMessageInput,
  execute: generateCommitMessage,
});

export const writeReviewToMarkdownTool = tool({
  name: "writeReviewToMarkdown",
  description: "Write a review to a markdown file",
  inputSchema: writeToMarkdown,
  execute: writeReviewToMarkdown,
});

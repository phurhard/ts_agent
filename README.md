# ts_agent

## Overview

The `ts_agent` project serves as an automated code review agent designed to streamline and enhance the code review process using AI.

### Objective

The primary goal of the project is to provide clear, constructive, and actionable feedback on code changes, focusing on areas such as:

- **Correctness**: Ensure the code performs its intended function without bugs or logic errors.
- **Clarity**: Improve readability and maintainability through clear naming, structure, and comments.
- **Maintainability**: Facilitate future extensions and debugging by reducing complexity and duplication.
- **Consistency**: Adhere to existing codebase conventions and patterns.
- **Performance**: Identify and address inefficiencies and bottlenecks.
- **Security**: Prevent vulnerabilities related to inputs, authentication, and external APIs.
- **Testing**: Ensure thorough test coverage and meaningful tests.
- **Scalability & Robustness**: Handle stress, scale, and edge conditions effectively.

### Key Features

- **codeReviewAgent Function**: Uses AI to process code review prompts and stream results.
- **System Prompt**: Guides the AI's behavior and feedback style.
- **Tools**:
  - **getFileChangesInDirectoryTool**: Extracts file changes for review.
  - **generateCommitMessageTool**: Generates commit messages using natural language processing.
  - **writeReviewToMarkdownTool**: Writes reviews to markdown files for easy sharing.

### Installation

To install dependencies:

```bash
bun install
```

### Running the Agent

To run:

```bash
bun run index.ts
```

### Technical Details

This project was created using `bun init` in bun v1.2.22. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime. The project utilizes AI models, specifically Google's `models/gemini-2.5-flash`, for generating review content and commit messages.

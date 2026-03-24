# Custom Coding Agent

A mini AI coding agent built from scratch using the Anthropic SDK. This implements the same core agentic loop pattern used by tools like Claude Code, Cursor, and Devin.

> Built as part of the [Modern Software Developer Bootcamp](https://github.com/VizuaraAI/modern-software-developer-bootcamp) — Day 2 project.
> Full build prompts: [PROMPTS.md](https://github.com/VizuaraAI/modern-software-developer-bootcamp/blob/main/day-2/projects/custom-coding-agent/PROMPTS.md)

## How It Works

The agent runs an **agentic loop** — the same foundational pattern behind all AI coding tools:

1. You give it a task in natural language
2. Claude decides what tool to call (or says it's done)
3. The agent executes the tool and sends the result back
4. Repeat until the task is complete

### Tools

The agent exposes 3 tools to Claude:

| Tool | Description |
|------|-------------|
| `read_file(path)` | Reads and returns file contents |
| `write_file(path, content)` | Writes a file, creating parent directories if needed |
| `run_command(command)` | Runs a shell command with a 30-second timeout |

### Safety

- Maximum of **25 iterations** to prevent infinite loops
- **30-second timeout** on shell commands
- Each tool call is logged with input/result previews

## Setup

### Prerequisites

- Node.js (v18+)
- An [Anthropic API key](https://console.anthropic.com/)

### Install

```bash
npm install
```

### Configure

Create a `.env` file with your API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

## Usage

```bash
node agent.js "your task description here"
```

### Examples

```bash
# Create and run a Python script
node agent.js "Create a Python script called hello.py that prints 'Hello from the agent!' and then run it"

# Create a JS function with tests
node agent.js "Create a JavaScript function in fib.js that returns the nth Fibonacci number using recursion, then write a small test at the bottom that prints fib(10) and run it"
```

### Sample Output

```
--- Iteration 1 ---
Tool: write_file
  Input: {"path":"fib.js","content":"function fib(n) {\n    if (n <= 0) return 0;\n    if (n === ...
  Result: Successfully wrote to fib.js

--- Iteration 2 ---
Tool: read_file
  Input: {"path":"fib.js"}
  Result: function fib(n) {\n    if (n <= 0) return 0;\n    if (n === 1) return 1;\n    return fib...

--- Iteration 3 ---
Tool: run_command
  Input: {"command":"node fib.js"}
  Result: fib(10) = 55\n

--- Iteration 4 ---
The script works correctly. fib(10) = 55 ✓
```

## Project Structure

```
custom-coding-agent/
├── agent.js          # The coding agent (main file)
├── package.json      # Node.js project config (ESM)
├── .env              # Your Anthropic API key (not committed)
├── .gitignore        # Ignores node_modules and .env
└── screenshots/      # Demo screenshots
```

## Key Concept

The agentic loop is deceptively simple but incredibly powerful. In ~170 lines of JavaScript, you get an agent that can read, write, and execute code autonomously — the same core architecture that powers production AI coding tools.

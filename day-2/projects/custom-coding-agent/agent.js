import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import fs from "fs/promises";
import path from "path";
import { execSync } from "child_process";

// --- Tool definitions ---
const tools = [
  {
    name: "read_file",
    description: "Read the contents of a file at the given path.",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string", description: "The file path to read" },
      },
      required: ["path"],
    },
  },
  {
    name: "write_file",
    description:
      "Write content to a file at the given path. Creates parent directories if needed.",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string", description: "The file path to write to" },
        content: {
          type: "string",
          description: "The content to write to the file",
        },
      },
      required: ["path", "content"],
    },
  },
  {
    name: "run_command",
    description: "Run a shell command and return its stdout.",
    input_schema: {
      type: "object",
      properties: {
        command: { type: "string", description: "The shell command to run" },
      },
      required: ["command"],
    },
  },
];

// --- Tool implementations ---
async function readFile(filePath) {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return content;
  } catch (err) {
    return `Error reading file: ${err.message}`;
  }
}

async function writeFile(filePath, content) {
  try {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, content, "utf-8");
    return `Successfully wrote to ${filePath}`;
  } catch (err) {
    return `Error writing file: ${err.message}`;
  }
}

function runCommand(command) {
  try {
    const stdout = execSync(command, { timeout: 30_000, encoding: "utf-8" });
    return stdout;
  } catch (err) {
    if (err.killed) {
      return `Error: command timed out after 30 seconds`;
    }
    return `Error: ${err.message}`;
  }
}

async function executeTool(name, input) {
  switch (name) {
    case "read_file":
      return await readFile(input.path);
    case "write_file":
      return await writeFile(input.path, input.content);
    case "run_command":
      return runCommand(input.command);
    default:
      return `Unknown tool: ${name}`;
  }
}

// --- Logging helper ---
function preview(str, maxLen) {
  const oneLine = str.replace(/\n/g, "\\n");
  return oneLine.length <= maxLen ? oneLine : oneLine.slice(0, maxLen) + "…";
}

// --- Main agent loop ---
async function main() {
  const task = process.argv[2];
  if (!task) {
    console.log("Usage: node agent.js \"your task description here\"");
    process.exit(1);
  }

  const client = new Anthropic();

  const systemPrompt =
    "You are a coding agent. You can read files, write files, and run shell commands. " +
    "Break down tasks into steps. Always verify your work by reading files after writing " +
    "and running code after creating it.";

  const messages = [{ role: "user", content: task }];

  const MAX_ITERATIONS = 25;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    console.log(`\n--- Iteration ${i + 1} ---`);

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system: systemPrompt,
      tools,
      messages,
    });

    // Add assistant response to history
    messages.push({ role: "assistant", content: response.content });

    // If done, print final text and exit
    if (response.stop_reason === "end_turn") {
      const textBlocks = response.content.filter((b) => b.type === "text");
      if (textBlocks.length > 0) {
        console.log("\n" + textBlocks.map((b) => b.text).join("\n"));
      }
      break;
    }

    // Collect tool uses and execute them
    const toolUseBlocks = response.content.filter(
      (b) => b.type === "tool_use"
    );
    const toolResults = [];

    for (const toolUse of toolUseBlocks) {
      console.log(`\nTool: ${toolUse.name}`);
      console.log(`  Input: ${preview(JSON.stringify(toolUse.input), 100)}`);

      const result = await executeTool(toolUse.name, toolUse.input);

      console.log(`  Result: ${preview(result, 200)}`);

      toolResults.push({
        type: "tool_result",
        tool_use_id: toolUse.id,
        content: result,
      });
    }

    messages.push({ role: "user", content: toolResults });
  }

  if (messages[messages.length - 1].role !== "assistant") {
    console.log("\n⚠ Reached maximum iterations (25). Stopping.");
  }
}

main().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});

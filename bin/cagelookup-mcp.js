#!/usr/bin/env node
// Stdio bridge to the hosted CAGELookup MCP server (https://cagelookup.com/mcp) for clients that only run local servers.
// Set CAGELOOKUP_API_KEY to send your key; without it the free tools work with a daily limit.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const url = process.env.CAGELOOKUP_MCP_URL || "https://cagelookup.com/mcp";
const args = [url, "--transport", "http-only"];
if (process.env.CAGELOOKUP_API_KEY) args.push("--header", `Authorization: Bearer ${process.env.CAGELOOKUP_API_KEY}`);

const pkgDir = path.dirname(require.resolve("mcp-remote/package.json"));
const bin = require("mcp-remote/package.json").bin;
const entry = path.join(pkgDir, typeof bin === "string" ? bin : bin["mcp-remote"]);
const child = spawn(process.execPath, [entry, ...args], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));

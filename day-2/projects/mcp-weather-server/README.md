# MCP Weather Server

An MCP (Model Context Protocol) server that provides weather tools for Claude. Exposes two tools — `get_current_weather` and `get_forecast` — over stdio, with hardcoded realistic data for 8 major cities and plausible generated data for any other city.

This project was built as part of the [VizuaraAI Modern Software Developer Bootcamp](https://github.com/VizuaraAI/modern-software-developer-bootcamp), following the prompts at:

https://github.com/VizuaraAI/modern-software-developer-bootcamp/blob/main/day-2/projects/mcp-weather-server/PROMPTS.md

## Setup

```bash
npm install
```

## Register with Claude Code

```bash
claude mcp add weather-server node /Users/karunswaroop/Documents/Utilities/vizuara/ModernSoftwareDeveloper/mcp-weather-server/server.js
```

## Verify Registration

```bash
claude mcp list
```

Expected output:

```
weather-server: node /Users/karunswaroop/Documents/Utilities/vizuara/ModernSoftwareDeveloper/mcp-weather-server/server.js - ✓ Connected
```

## Tools

- **get_current_weather** — Returns temperature, condition, humidity, wind speed, and feels-like for a given city.
- **get_forecast** — Returns a 1–7 day forecast with highs, lows, conditions, and rain chance.

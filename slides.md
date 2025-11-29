---
theme: default
background: /pptx_media/image1.jpeg
style: "background-image: url('/pptx_media/image1.jpeg') !important; background-size: cover !important; background-position: center !important;"
title: "Building Autonomous Web Agents"
class: text-center
transition: slide-left
mdc: true
lineNumbers: true
colorSchema: dark
---

<!--
Title Slide - Uses image1.jpeg (circuit board) as background
-->

# Building Autonomous Web Agents

### From MCP to Chrome DevTools Protocol

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

<h1 style="color: #ddd; text-align: center; margin-bottom: 2rem;">About Me</h1>

<div grid="~ cols-[1fr_3fr] gap-8 items-center" style="max-width: 1200px; margin: 0 auto; padding: 0 2rem;">

  <div>
    <img src="/me.png" width="250" style="border-radius: 50%" />
  </div>

<div style="list-style: none; padding-left: 0; font-size: 0.95rem;">
👨‍💻 Full-Stack Engineer/Architect with 13+ years of experience

💡 Google Developer Expert (Web Technologies / Angular)

🎓 Lecturer @ Sofia University for 10+ years

<div style="font-size: 0.85rem;">🌐 TypeScript, NextJS, Angular, React, NodeJS, GCP, AWS, NX and many more</div>

🚀 Passionate about building scalable and performant systems

🎤 Lecturer, event organizer, mentor

  </div>

</div>
<div class="absolute bottom-4 right-4 flex gap-4">
  <div class="text-center">
    <img src="/github-qrcode.png" class="w-20 h-20 rounded shadow-lg" />
    <div class="text-xs mt-1">GitHub</div>
  </div>
  <div class="text-center">
    <img src="/linkedin-qrcode.png" class="w-20 h-20 rounded shadow-lg" />
    <div class="text-xs mt-1">LinkedIn</div>
  </div>
</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

<div style="height: 100%; display: flex; align-items: center; justify-content: center; flex-direction: column">
  <span style="color: #ddd; font-size: 2rem; margin-bottom: 12px">Me in my spare time</span>
  <img src="/me.gif" alt="infer type flow" style="border-radius: 12px; height: 90%;" />
</div>

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

# Agenda

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; margin-top: 3rem; max-width: 1200px; margin-left: auto; margin-right: auto;">

<div style="text-align: left;">

## 📚 Part 1: Foundation

Understanding the Building Blocks

_MCP · Chrome DevTools Protocol_

</div>

<div style="text-align: left;">

## 🏗️ Part 2: Implementation

Building with Stagehand

_AI-Powered Browser Automation_

</div>

<div style="text-align: left;">

## 🚀 Part 3: Advanced Topics

Stagehand v3 Architecture Deep Dive

_v3 Revolution · Agent Orchestration · Self-Healing_

</div>

<div style="text-align: left;">

## 🔗 Part 4: Integration

Connecting AI to the Web

_MCP Servers for Browser Control_

</div>

</div>

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

# Part 1: Foundation

## Understanding the Building Blocks

MCP · Chrome DevTools Protocol

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

<div class="flex flex-col items-center justify-center h-full">

# MCP

## Model Context Protocol

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# What is MCP?

**Model Context Protocol** - connects AI systems to external tools

- 🔗 Universal AI-to-tool communication
- 🌐 Client-server architecture
- 🧩 One protocol, infinite tools

✨ The **USB for AI**

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# MCP Architecture: How It Works

<div class="flex justify-center items-center h-full" style="transform: scale(1.8);">

```mermaid
flowchart LR
    LLM[🤖 LLM]
    Client[MCP Client]
    Server1[MCP Server:<br/>Database]
    Server2[MCP Server:<br/>Browser]
    Server3[MCP Server:<br/>File System]

    LLM <--> Client
    Client -->|JSON-RPC| Server1
    Client -->|JSON-RPC| Server2
    Client -->|JSON-RPC| Server3

    Server1 --> DB[(DB)]
    Server2 --> Browser[Browser]
    Server3 --> Files[Files]

    style LLM fill:#4a90e2,color:#fff
    style Client fill:#8b6f5e,color:#fff
    style Server1 fill:#50c878,color:#fff
    style Server2 fill:#50c878,color:#fff
    style Server3 fill:#50c878,color:#fff
```

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# MCP Components: Client & Server

<div style="display: flex; gap: 6rem; height: 70%; justify-content: center; align-items: center;">

<div>

### 🖥️ **MCP Client**

- Protocol negotiation
- Tool discovery & execution
- Message transport

_Lives in AI applications_

</div>

<div>

### 🔌 **MCP Server**

- Exposes tools/functions
- Manages resources
- Handles multiple clients

_Provides capabilities_

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Why MCP Matters for Autonomous Agents

<div style="display: flex; gap: 6rem; justify-content: center; align-items: flex-start; margin-top: 3rem;">

<div>

### ❌ **Before MCP**

```mermaid
flowchart TD
    A1[Agent 1] -.-> T1[Tool A]
    A1 -.-> T2[Tool B]
    A1 -.-> T3[Tool C]
    A2[Agent 2] -.-> T1
    A2 -.-> T2
    A2 -.-> T3

    style A1 fill:#e74c3c,color:#fff
    style A2 fill:#e74c3c,color:#fff
```

- Custom integrations
- N×M complexity
- Hard to maintain

</div>

<div>

### ✅ **With MCP**

```mermaid
flowchart TD
    A1[Agent 1] --> MCP[MCP]
    A2[Agent 2] --> MCP
    MCP --> T1[Tool A]
    MCP --> T2[Tool B]
    MCP --> T3[Tool C]

    style MCP fill:#50c878,color:#fff
    style A1 fill:#4a90e2,color:#fff
    style A2 fill:#4a90e2,color:#fff
```

- Standard interface
- Plug-and-play
- Easy to extend
- Scalable

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# MCP Ecosystem

<div style="display: flex; gap: 6rem; height: 70%; justify-content: center; align-items: center;">

<div>

### 🗄️ Data & Storage

- Database MCP
- File System MCP

<div style="margin-top: 2.5rem;"></div>

### 🌐 Web & Browser

- Browser MCP
- HTTP API MCP

</div>

<div>

### 🛠️ Development

- Git MCP
- Code Analysis MCP

<div style="margin-top: 2.5rem;"></div>

### 🤖 Specialized

- Chrome DevTools MCP
- Stagehand MCP

</div>

</div>

✨ MCP transforms isolated AI into **connected agents**

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Example: Creating a Simple MCP Server

**Let's build a basic MCP server from scratch** - exposing custom tools to AI agents

<div style="margin-top: 2rem;">

### **What we'll build:**

A simple **Calculator MCP Server** that exposes math operations as tools for AI agents.

</div>

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 2rem;">

<div>

**Server Side:**

- Define tools (add, multiply, etc.)
- Handle tool execution
- Expose via MCP protocol

</div>

<div>

**Client Side:**

- Connect to MCP server
- Discover available tools
- Execute tools via AI agent

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Step 1: MCP Server Setup

**Install dependencies and create the server structure**

```bash
npm install @modelcontextprotocol/sdk zod
```

```typescript {all|1-2|4-8|10-15|all}
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// Create MCP server instance
const server = new Server(
  {
    name: "calculator-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {}, // Declare that this server provides tools
    },
  }
);
```

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Step 2: Define Tools

**Register tools that AI agents can call**

<Transform :scale="0.8">

```typescript {all|1-15|16-29|all}
// Tool 1: Addition
server.setRequestHandler("tools/list", async () => ({
  tools: [
    {
      name: "add",
      description: "Add two numbers together",
      inputSchema: {
        type: "object",
        properties: {
          a: { type: "number", description: "First number" },
          b: { type: "number", description: "Second number" },
        },
        required: ["a", "b"],
      },
    },
    {
      name: "multiply",
      description: "Multiply two numbers",
      inputSchema: {
        type: "object",
        properties: {
          a: { type: "number", description: "First number" },
          b: { type: "number", description: "Second number" },
        },
        required: ["a", "b"],
      },
    },
  ],
}));
```

</Transform>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Step 3: Implement Tool Execution

**Handle tool calls from AI agents**

<Transform :scale="0.8">

```typescript {all|1-4|5-16|17-27|all}
server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "add": {
      const { a, b } = args as { a: number; b: number };
      const result = a + b;
      return {
        content: [
          {
            type: "text",
            text: `${a} + ${b} = ${result}`,
          },
        ],
      };
    }
    case "multiply": {
      const { a, b } = args as { a: number; b: number };
      const result = a * b;
      return {
        content: [{ type: "text", text: `${a} × ${b} = ${result}` }],
      };
    }
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});
```

</Transform>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Step 4: Start the Server

**Connect transport and run the server**

```typescript {all|1-6|8-12|all}
async function main() {
  // Use stdio transport for communication
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Calculator MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
```

**Run the server:**

```bash
node calculator-server.js
```

✨ **Your MCP server is now ready!** AI agents can discover and use your calculator tools.

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Step 5: Using the MCP Server

**Configure Claude Desktop to use your server**

<Transform :scale="0.75">

<div style="margin-top: 2rem;">

**Add to Claude Desktop config** (`~/Library/Application Support/Claude/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "calculator": {
      "command": "node",
      "args": ["/path/to/calculator-server.js"]
    }
  }
}
```

</div>

<div style="margin-top: 2rem;">

**Now ask Claude:**

> "Use the calculator to add 42 and 58, then multiply the result by 3"

Claude will:

1. Discover your `add` and `multiply` tools
2. Call `add(42, 58)` → returns 100
3. Call `multiply(100, 3)` → returns 300
4. Respond: "The result is 300"

</div>

</Transform>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Step 6: Publishing Your MCP Server

**Make your MCP server available to the community**

<Transform :scale="0.7">

<div style="margin-top: 1.5rem;">

### **1. Publish to npm**

```bash
# Prepare your package.json
npm init -y

# Add MCP server metadata
{
  "name": "mcp-calculator-server",
  "version": "1.0.0",
  "main": "calculator-server.js",
  "bin": {
    "mcp-calculator": "./calculator-server.js"
  }
}

# Add shebang to calculator-server.js
# #!/usr/bin/env node

# Publish to npm
npm publish
```

</div>

<div style="margin-top: 1.5rem;">

### **2. Submit to MCP Registry**

Visit [modelcontextprotocol.io/registry](https://modelcontextprotocol.io/registry) to:

- Submit your server for listing
- Provide usage examples and documentation
- Help others discover your MCP server

**Note:** The MCP registry is new and still under active development. Adoption is growing!

</div>

<div style="margin-top: 1.5rem;">

✨ **Your server is now available for anyone to use!**

```bash
# Users can install via npm
npm install -g mcp-calculator-server
```

</div>

</Transform>

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

<div class="flex flex-col items-center justify-center h-full">

# CDP

## Chrome DevTools Protocol

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# What is CDP?

**Chrome DevTools Protocol** - low-level browser control APIs

- 🔧 Powers Chrome DevTools
- 🌐 Used by Puppeteer, Playwright, Stagehand
- 🚀 Direct browser access via WebSocket

✨ The **API of the browser itself**

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# CDP Architecture: Domains, Commands & Events

CDP organizes functionality into **domains**, each with **commands** (requests) and **events** (notifications).

<div style="display: flex; gap: 6rem; height: 70%; justify-content: center; align-items: center;">

<div>

**Key Domains:**

- 🌳 **DOM** - Read/write Document Object Model
- 🌐 **Network** - Monitor HTTP requests/responses
- 🐛 **Debugger** - Set breakpoints, step through code
- 📄 **Page** - Navigate, capture screenshots
- ⚡ **Performance** - Profile and optimize
- 🎯 **Input** - Simulate mouse/keyboard events

</div>

<div>

**Communication Pattern:**

```mermaid
sequenceDiagram
    participant Client
    participant Browser
    Client->>Browser: Command (Page.navigate)
    Browser->>Client: Response (success)
    Browser->>Client: Event (Page.loadEventFired)
```

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# How CDP Works: WebSocket Communication

CDP uses **WebSocket** for persistent, bi-directional communication between client and browser.

```mermaid
flowchart LR
    A[Your Code] -->|WebSocket| B[CDP Server :9222]
    B -->|Commands| C[Browser Engine]
    C -->|Events| B
    B -->|Events| A

    style B fill:#8b6f5e,color:#fff
    style C fill:#4a90e2,color:#fff
```

**The Flow:**

1. 🚀 Launch browser with `--remote-debugging-port=9222`
2. 🔌 Connect to WebSocket endpoint
3. 📤 Send JSON commands: `{"id": 1, "method": "Page.navigate", "params": {"url": "..."}}`
4. 📥 Receive responses and events as JSON
5. 🔄 Maintain persistent connection for real-time updates

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# CDP in Action: Example Commands

<div style="margin-bottom: 2rem;">

Here's what raw CDP communication looks like:

</div>

<div style="display: flex; gap: 6rem; height: 70%; justify-content: center; align-items: center;">

<div>

**Command: Navigate to URL**

```json
{
  "id": 1,
  "method": "Page.navigate",
  "params": {
    "url": "https://example.com"
  }
}
```

**Command: Take Screenshot**

```json
{
  "id": 2,
  "method": "Page.captureScreenshot",
  "params": {
    "format": "png"
  }
}
```

</div>

<div>

**Event: Network Request**

```json
{
  "method": "Network.requestWillBeSent",
  "params": {
    "requestId": "123",
    "request": {
      "url": "https://api.example.com",
      "method": "GET"
    }
  }
}
```

**Event: DOM Changed**

```json
{
  "method": "DOM.documentUpdated"
}
```

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Why CDP Matters: Real-World Use Cases

<div style="margin-bottom: 2rem;">

CDP powers some of the most important tools in modern web development:

</div>

<div style="display: flex; gap: 6rem; height: 70%; justify-content: center; align-items: center;">

<div>

### 🧪 **Testing & Automation**

- End-to-end testing (Puppeteer, Playwright)
- Chrome/Chromium-based browser testing
- Headless browser automation
- CI/CD pipeline integration

<div style="margin-top: 2.5rem;"></div>

### 📊 **Performance Monitoring**

- Real-time performance traces
- Network throttling simulation
- CPU/memory profiling
- Core Web Vitals measurement

</div>

<div>

### 🐛 **Debugging & Development**

- Live DOM/CSS inspection
- Network request monitoring
- Console log extraction
- Device emulation

<div style="margin-top: 2.5rem;"></div>

### 🤖 **AI-Enhanced Workflows**

- AI agents controlling browsers
- Automated code verification
- Intelligent web scraping
- Dynamic content extraction

</div>

</div>

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

# Part 2: Implementation

## Building with Stagehand

AI-Powered Browser Automation

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# What is Stagehand?

Stagehand is an **AI-powered browser automation framework** - one powerful implementation of autonomous web agents.

Built by <img src="/browserbase.png" class="inline-block h-8 align-middle bg-white rounded px-1 py-0.5 -mt-2" />, it bridges the gap between:

- ⚙️ **Traditional automation tools** (deterministic but fragile)
- 🤖 **Pure AI agents** (flexible but unpredictable)

✨ Stagehand seamlessly blends **deterministic code** with **natural language instructions** for resilient, adaptable workflows.

**Key Innovation:** Direct communication with Chrome/Chromium via **Chrome DevTools Protocol (CDP)** + AI-powered adaptability.

<div class="absolute bottom-4 right-4 text-center">
  <div class="text-xs mt-1">Stagehand</div>
  <img src="/stagehand-qrcode.png" class="w-20 h-20 rounded shadow-lg" />
</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand v3 Architecture: Internal Layer

**🔧 Stagehand ↔ Browser Communication**

<div style="margin-top: 3rem;">

### **Stagehand v3's Core Change:**

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 2rem;">

<div>

**v2: Used Playwright**

```
Stagehand
    ↓
Playwright
    ↓
CDP
    ↓
Browser
```

❌ Extra abstraction layer
❌ Testing-first design
❌ Heavier footprint

</div>

<div>

**v3: Direct CDP**

```
Stagehand
    ↓
CDP
    ↓
Browser
```

✅ 44% faster execution
✅ Better iframe & shadow DOM
✅ Compatible with Bun, remote browsers
✅ Automation-first design

</div>

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand v3 Architecture: External Layer

**🌐 Your Code ↔ Stagehand Communication**

<div style="margin-top: 3rem;">

```
Your Code (act/extract/observe)
    ↓
Stagehand
    ├─ AI Model (Claude/GPT-4)
    ├─ Cache Layer
    ├─ Accessibility Tree Parser
    └─ Action Validator
    ↓
CDP (Chrome DevTools Protocol)
    ↓
Browser
```

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# How it Works: 3 Simple Commands

- ⚡ **Act** - Tell the browser what to do in plain English.

  ```ts
  await stagehand.act("click the login button");
  ```

- 📊 **Extract** - Get exactly the data you need, structured perfectly.

  ```ts
  const result = await stagehand.extract(
    "product details",
    z.object({ title: z.string(), price: z.number() })
  );
  ```

- 🔍 **Observe** - Ask the browser what it sees.
  ```ts
  await stagehand.observe("what buttons are on the page?");
  ```

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Inside Stagehand: The Execution Flow

<div style="margin-top: 2rem;">

**What happens when you run `stagehand.act("click login")`?**

<div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 2rem; font-size: 0.7rem;">

<div style="background: #4a90e2; padding: 0.8rem; border-radius: 8px; text-align: center; color: #fff; flex: 1;">
① Input
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #333; padding: 0.8rem; border-radius: 8px; text-align: center; border: 2px solid #fff; flex: 1;">
② Cache?*
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #333; padding: 0.8rem; border-radius: 8px; text-align: center; border: 2px solid #fff; flex: 1;">
③ Context
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #50c878; padding: 0.8rem; border-radius: 8px; text-align: center; color: #fff; flex: 1;">
④ AI Model
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #333; padding: 0.8rem; border-radius: 8px; text-align: center; border: 2px solid #fff; flex: 1;">
⑤ Tool
</div>

</div>

<div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 1rem; font-size: 0.7rem; position: relative;">

<div style="background: #333; padding: 0.8rem; border-radius: 8px; text-align: center; border: 2px solid #fff; flex: 1;">
⑥ MCP Layer?**
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #8b6f5e; padding: 0.8rem; border-radius: 8px; text-align: center; color: #fff; flex: 1;">
⑦ Execution
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #e74c3c; padding: 0.8rem; border-radius: 8px; text-align: center; color: #fff; flex: 1;">
⑧ CDP
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #f39c12; padding: 0.8rem; border-radius: 8px; text-align: center; color: #fff; flex: 1;">
⑨ Browser Executes
</div>

<div style="color: #fff; font-size: 1.5rem;">→</div>

<div style="background: #9b59b6; padding: 0.8rem; border-radius: 8px; text-align: center; color: #fff; flex: 1;">
⑩ Feedback Loop ↻
</div>

<div style="color: #fff; font-size: 1.5rem; position: absolute; right: -2rem;">↩</div>

</div>

<div style="margin-top: 2rem; font-size: 0.85rem;">

**Key Features:** 🔄 Self-healing · 💾 Caching · 🤖 AI reasoning · ⚡ CDP direct

<div style="margin-top: 1rem; font-size: 0.75rem; opacity: 0.8;">

\* Cache lookup happens early - if hit, skips AI call entirely<br/>
\*\* MCP Layer is only used when external AI agents (like Claude) control Stagehand<br/>
③ Context = Building the AI prompt (Accessibility Tree + user action + page state)

</div>

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# How Stagehand Sees the Web

**The Accessibility Tree approach** - human-like page understanding

- 🧩 **The Problem** - Web pages have thousands of lines of code (HTML/CSS) that confuse AI
- 🌳 **The Solution** - Stagehand looks at the page like a human does
  - Ignores the code noise
  - Focuses on what's important: buttons, text, inputs
- ⚡ **The Result** - Faster, cheaper, and much smarter

✨ **80-90% token reduction** through intelligent DOM compression

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# The Accessibility Tree Advantage

**From DOM chaos to semantic clarity** - 80-90% token reduction

<div class="grid grid-cols-3 gap-4 items-center">

<div>

**Raw DOM**

- Thousands of nodes
- Nested `<div>`, `<span>`, CSS clutter
- Token heavy, brittle

</div>

<div class="text-center text-4xl">➡️</div>

<div>

**Accessibility Tree**

```json
{
  "role": "button",
  "name": "Login",
  "state": "enabled"
}
```

- Semantic & compact
- Aligns with NL instructions
</div>

</div>

✨ **Stagehand sends this optimized tree to the LLM** → less cost, more reliability.

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Getting Started with Stagehand

**Your first autonomous browser agent** - simple Google search automation

```ts {1|1,2,3,4-7,14|1,2,3,4-7,14,8|1,2,3,4-7,14,8-9|1,2,3,4-7,14,8-10|1,2,3,4-7,14,8-11|1,2,3,4-7,14,8-12|1,2,3,4-7,14,8-13|all}
import { Stagehand } from "@browserbasehq/stagehand";

async function example() {
  const stagehand = new Stagehand({
    env: "LOCAL", // Runs Chrome locally
    verbose: 1, // Enable logging
    // Uses OpenAI GPT-4 by default (requires OPENAI_API_KEY env var)
  });
  await stagehand.init();
  const page = stagehand.context.pages()[0];
  await page.goto("https://google.com");
  await stagehand.act("type in 'Browserbase'");
  await stagehand.act("press enter");
  await stagehand.close();
}

(async () => {
  await example();
})();
```

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand: Built for Scale

**Performance & flexibility** - optimized for production workloads

- 💰 **Cost Optimized** - LLM & action caching, 80-90% token reduction
- 🧠 **Multi-Model Support** - OpenAI, Anthropic, and more; configure different models per operation (act, extract, observe)
- ⚡ **Flexible Runtime** - Local or Browserbase Cloud

✨ **Enterprise-ready** performance without the enterprise complexity

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

# Part 3: Advanced Topics

## Stagehand v3 Architecture Deep Dive

Agent Orchestration · Self-Healing

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Agent Orchestration

**Iterative loops** - autonomous multi-step workflows with self-healing

- 🎯 **Instruction → Action** - high-level goals converted to browser steps
- 🧠 **LLM Reasoning** - analyzes state + screenshot to plan next step
- ⚡ **Action Execution** - performs clicks, typing, navigation
- 👀 **Visual Feedback** - screenshot returned to LLM for validation
- 🔄 **Self-Healing** - adapts when errors or unexpected state occurs

✨ **Production-ready** resilience without brittle selectors

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Key Components

**Core architecture** - modular design for flexible automation

- 🏗 **Stagehand** - orchestrates browser lifecycle (`init`, `agent`, `close`)
- 📄 **StagehandPage** - CDP-based page abstraction (`act`, `extract`, `observe`)
- 🌐 **StagehandContext** - manages contexts & multiple pages
- 🤖 **StagehandAgent** - orchestrates workflows with planner + memory
- 🗂 **SessionManager** - checkpoint & restore browser state
- ⚡ **Handlers** - `ActHandler`, `ExtractHandler`, `ObserveHandler`
- 💾 **ActionCache** - stores successful actions

✨ **Composable** building blocks for any automation scenario

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Caching Strategies

- 📂 **LLM Cache** – stores model responses (JSON on disk / cloud)
- ⚡ **Action Cache** – replays validated browser steps deterministically
- 👀 **Observe and Act** – preview AI intent before execution

```mermaid
flowchart LR
  O[Observe: AI proposes action] --> V[Validate success]
  V -->|Success| C[Cache action]
  V -->|Fail| R[Retry / Adjust]
  C --> A[Act: Deterministic replay next time]
```

**Example:** First call to `act("click login")` → AI determines selector, executes, validates → caches the action. Second call with same input → skips AI entirely, replays cached action.

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Browser Session Persistence

<div style="display: flex; gap: 6rem; height: 70%; justify-content: center; align-items: center;">
<div>

- ☁️ Custom local implementation or out of the box with **Browserbase Cloud**
- 🔒 State preserved: cookies, localStorage, context
- ⚡ Resilient to:
  - Network disconnections
  - Process crashes
  - Restarts

✨ Long-running tasks survive failures.

</div>

<div>

```mermaid
stateDiagram-v2
    [*] --> Active
    Active --> Crash: Failure
    Crash --> Restore: Resume from Browserbase
    Restore --> Active
    Active --> Complete
    Complete --> [*]
```

</div>
</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# DEMO: Creating a bot that plays 2048

<div class="flex justify-center items-center h-full">
  <img src="/2048.png" class="h-100" />
</div>

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

# Part 4: Integration

## Connecting AI to the Web

MCP Servers for Browser Control

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand as an MCP Server

Stagehand can act as an **MCP Server**, exposing browser automation capabilities to AI agents through the Model Context Protocol.

<div style="display: flex; justify-content: center; align-items: center; margin-top: 3rem;">

<div style="width: 90%; max-width: 1200px;">

```mermaid
flowchart LR
    Claude[🤖 AI Agent] --> MCPClient[MCP Client]
    MCPClient -->|JSON-RPC| MCPServer[MCP Server]
    MCPServer --> Stagehand[Stagehand]
    Stagehand --> CDP[CDP]
    CDP --> Chrome[Browser]

    style MCPClient fill:#8b6f5e,color:#fff
    style MCPServer fill:#50c878,color:#fff
    style Stagehand fill:#4a90e2,color:#fff
    style CDP fill:#e74c3c,color:#fff
```

</div>

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand MCP: Capabilities

**Exposing browser automation to AI agents** - powerful tools via MCP

- 🎯 **`act`** - execute browser actions via natural language
- 📊 **`extract`** - pull structured data from web pages
- 👀 **`observe`** - query page state and elements
- 🧭 **`navigate`** - control page navigation
- 🤖 **`agent`** - run multi-step autonomous workflows

✨ **Plug-and-Play** - works with any MCP-compatible AI (Claude, custom agents)

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand MCP in Action

**No code required** - just ask Claude to play 2048

<div style="background: #2d2d2d; border-radius: 12px; padding: 2rem; margin-top: 2rem; border: 2px solid #4a90e2;">

<div style="color: #888; margin-bottom: 1rem;">💬 **You:**</div>

<div style="color: #fff; font-size: 1.3rem; margin-bottom: 2rem;">
"Go to https://iliaidakiev.github.io/NG_2048_workshop/ and play the 2048 game for me. Try to get the highest score possible."
</div>

<div style="color: #888; margin-bottom: 1rem;">🤖 **Claude (via Stagehand MCP):**</div>

<div style="color: #4a90e2; font-size: 1.1rem;">
"I'll navigate to the game and start playing using strategic moves to combine tiles..."
</div>

</div>

✨ **No coding required** - the same bot we wrote in code, now accessible through natural language

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

<div class="flex flex-col items-center justify-center h-full">

# Chrome DevTools MCP

</div>

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Chrome DevTools MCP

**Official MCP server from the Chrome DevTools team** - brings browser debugging and performance analysis to AI agents.

- 🔧 **Built by Google Chrome Team** - Official implementation using Chrome DevTools Protocol
- 🐛 **Advanced Debugging** - Network monitoring, console logs, performance profiling
- 🤖 **Puppeteer-Powered** - Reliable browser automation with automatic waiting
- 📊 **Performance Insights** - Record traces, analyze bottlenecks, extract actionable insights

✨ **Key Difference:** While Stagehand MCP focuses on **AI-driven automation**, Chrome DevTools MCP focuses on **debugging and performance analysis**.

**GitHub:** [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Chrome DevTools MCP: Key Features

**Powerful debugging and performance tools** - for AI-powered development workflows

- 🔍 **Network Analysis** - monitor HTTP requests/responses
- 🐛 **Console Integration** - read browser logs and errors
- 🌐 **DOM Inspection** - analyze page structure and elements
- 📊 **Performance Traces** - record and analyze runtime performance
- 💾 **Memory Profiling** - track usage and detect leaks
- ⚡ **Core Web Vitals** - measure LCP, INP, CLS
- 🔦 **Lighthouse Integration** - automated audits

✨ **Powered by** Chrome DevTools Frontend + Puppeteer

---
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
---

# Stagehand MCP vs Chrome DevTools MCP

**Two powerful tools for different purposes** - complementary automation approaches

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 2rem;">

<div>

### 🤖 **Stagehand MCP**

**AI-powered automation**

- 🎯 Web scraping & data extraction
- 📝 Form filling & workflows
- 🤖 Natural language commands
- 🔄 Multi-step agent orchestration

</div>

<div>

### 🔧 **Chrome DevTools MCP**

**Debugging & performance**

- 🐛 Console & network debugging
- 📊 Performance profiling
- ⚡ Core Web Vitals analysis
- 🧪 Automated testing verification

</div>

</div>

✨ **Use together** - Stagehand for automation, Chrome DevTools for debugging

---
layout: center
background: /pptx_media/image25.jpeg
style: "background-image: url('/pptx_media/image25.jpeg') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

# Q&A 🙏

<div class="flex justify-center gap-8 mt-12">
  <div class="text-center">
    <img src="/github-qrcode.png" style="width: 150px; height: 150px; object-fit: contain;" class="rounded shadow-lg" />
    <div class="text-sm mt-2">GitHub</div>
  </div>
  <div class="text-center">
    <img src="/linkedin-qrcode.png" style="width: 150px; height: 150px; object-fit: contain;" class="rounded shadow-lg" />
    <div class="text-sm mt-2">LinkedIn</div>
  </div>
</div>

---
layout: center
background: /pptx_media/image30.png
style: "background-image: url('/pptx_media/image30.png') !important; background-size: cover !important; background-position: center !important;"
class: text-center
---

<!-- Sponsors Slide -->

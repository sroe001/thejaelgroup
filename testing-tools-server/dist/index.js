#!/usr/bin/env node

// src/index.ts
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError
} from "@modelcontextprotocol/sdk/types.js";

// src/adapters/FakeFileSystemProvider.ts
var FakeFileSystemProvider = class {
  constructor() {
    this.files = /* @__PURE__ */ new Map();
  }
  async readFile(path) {
    const content = this.files.get(path);
    if (content === void 0) {
      throw new Error(`ENOENT: no such file or directory '${path}'`);
    }
    return content;
  }
  async writeFile(path, content) {
    this.files.set(path, content);
  }
  async exists(path) {
    return this.files.has(path);
  }
  async delete(path) {
    if (!this.files.has(path)) {
      throw new Error(`ENOENT: no such file or directory '${path}'`);
    }
    this.files.delete(path);
  }
  async readdir(path) {
    const entries = [];
    for (const filePath of this.files.keys()) {
      if (filePath.startsWith(path)) {
        const remainder = filePath.slice(path.length);
        if (remainder.startsWith("/")) {
          const parts = remainder.slice(1).split("/");
          if (parts[0] && !entries.includes(parts[0])) {
            entries.push(parts[0]);
          }
        }
      }
    }
    return entries;
  }
  async clear() {
    this.files.clear();
  }
  getAllFiles() {
    return new Map(this.files);
  }
};

// src/services/SnapshotService.ts
var SnapshotService = class {
  constructor() {
    this.snapshots = /* @__PURE__ */ new Map();
  }
  getKey(scopeId, name) {
    return `${scopeId}:${name}`;
  }
  async createSnapshot(scopeId, name, data) {
    const key = this.getKey(scopeId, name);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const snapshot = {
      name,
      scopeId,
      data,
      createdAt: now,
      updatedAt: now
    };
    this.snapshots.set(key, snapshot);
    return snapshot;
  }
  async getSnapshot(scopeId, name) {
    const key = this.getKey(scopeId, name);
    return this.snapshots.get(key) || null;
  }
  async compareSnapshot(scopeId, name, data) {
    const existing = await this.getSnapshot(scopeId, name);
    if (!existing) {
      return { matches: false, diff: "Snapshot does not exist" };
    }
    if (existing.data === data) {
      return { matches: true };
    }
    return {
      matches: false,
      diff: this.computeDiff(existing.data, data),
      existing: existing.data
    };
  }
  async updateSnapshot(scopeId, name, data) {
    const key = this.getKey(scopeId, name);
    const existing = this.snapshots.get(key);
    if (!existing) {
      return this.createSnapshot(scopeId, name, data);
    }
    const updated = {
      ...existing,
      data,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.snapshots.set(key, updated);
    return updated;
  }
  async deleteSnapshot(scopeId, name) {
    const key = this.getKey(scopeId, name);
    return this.snapshots.delete(key);
  }
  async listSnapshots(scopeId) {
    const results = [];
    for (const snapshot of this.snapshots.values()) {
      if (snapshot.scopeId === scopeId) {
        results.push(snapshot);
      }
    }
    return results;
  }
  computeDiff(oldData, newData) {
    const oldLines = oldData.split("\n");
    const newLines = newData.split("\n");
    const diffLines = [];
    const maxLen = Math.max(oldLines.length, newLines.length);
    for (let i = 0; i < maxLen; i++) {
      const oldLine = oldLines[i];
      const newLine = newLines[i];
      if (oldLine === newLine) {
        diffLines.push(`  ${oldLine || ""}`);
      } else {
        if (oldLine !== void 0) {
          diffLines.push(`- ${oldLine}`);
        }
        if (newLine !== void 0) {
          diffLines.push(`+ ${newLine}`);
        }
      }
    }
    return diffLines.join("\n");
  }
  async clearScope(scopeId) {
    for (const key of this.snapshots.keys()) {
      if (key.startsWith(`${scopeId}:`)) {
        this.snapshots.delete(key);
      }
    }
  }
};

// src/services/FixtureService.ts
var FixtureService = class {
  constructor() {
    this.fakerTemplates = {
      "name.firstName": () => this.randomFrom(["John", "Jane", "Bob", "Alice", "Charlie", "Diana"]),
      "name.lastName": () => this.randomFrom(["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia"]),
      "name.fullName": () => `${this.fakerTemplates["name.firstName"]()} ${this.fakerTemplates["name.lastName"]()}`,
      "internet.email": () => `user${Math.floor(Math.random() * 1e3)}@example.com`,
      "internet.url": () => `https://example${Math.floor(Math.random() * 100)}.com`,
      "address.city": () => this.randomFrom(["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"]),
      "address.country": () => this.randomFrom(["USA", "Canada", "UK", "Australia", "Germany"]),
      "phone.number": () => `+1-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9e3 + 1e3)}`,
      "date.past": () => new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1e3).toISOString(),
      "date.future": () => new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1e3).toISOString(),
      "date.recent": () => new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1e3).toISOString(),
      "lorem.words": () => "lorem ipsum dolor sit amet consectetur adipiscing elit",
      "lorem.sentence": () => "This is a generated sentence for testing purposes.",
      "company.name": () => `${this.randomFrom(["Tech", "Global", "Smart", "Fast", "Blue"])} ${this.randomFrom(["Corp", "Inc", "Solutions", "Systems", "Labs"])}`,
      "datatype.uuid": () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0;
        return (c === "x" ? r : r & 3 | 8).toString(16);
      }),
      "random.number": () => Math.floor(Math.random() * 1e3),
      "random.float": () => Math.random() * 1e3,
      "random.boolean": () => Math.random() > 0.5
    };
  }
  randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  async generateFixture(schema) {
    return this.generateFromSchema(schema);
  }
  async generateFixtureArray(schema, count) {
    return Array.from({ length: count }, () => this.generateFromSchema(schema));
  }
  generateFromSchema(schema) {
    if (schema.default !== void 0) {
      return schema.default;
    }
    if (schema.faker && this.fakerTemplates[schema.faker]) {
      return this.fakerTemplates[schema.faker]();
    }
    if (schema.enum) {
      return this.randomFrom(schema.enum);
    }
    switch (schema.type) {
      case "string":
        return this.generateString(schema);
      case "number":
        return this.generateNumber(schema);
      case "boolean":
        return Math.random() > 0.5;
      case "null":
        return null;
      case "array":
        return this.generateArray(schema);
      case "object":
        return this.generateObject(schema);
      default:
        return null;
    }
  }
  generateString(schema) {
    if (schema.faker && this.fakerTemplates[schema.faker]) {
      return String(this.fakerTemplates[schema.faker]());
    }
    const length = Math.floor(Math.random() * 20) + 5;
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
  generateNumber(schema) {
    if (schema.faker && this.fakerTemplates[schema.faker]) {
      return Number(this.fakerTemplates[schema.faker]());
    }
    return Math.floor(Math.random() * 1e3);
  }
  generateArray(schema) {
    if (!schema.items) {
      return [];
    }
    const minItems = schema.minItems ?? 1;
    const maxItems = schema.maxItems ?? 5;
    const count = Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems;
    return Array.from({ length: count }, () => this.generateFromSchema(schema.items));
  }
  generateObject(schema) {
    if (!schema.properties) {
      return {};
    }
    const result = {};
    for (const [key, propSchema] of Object.entries(schema.properties)) {
      result[key] = this.generateFromSchema(propSchema);
    }
    return result;
  }
  addFakerTemplate(name, generator) {
    this.fakerTemplates[name] = generator;
  }
  getAvailableFakerTemplates() {
    return Object.keys(this.fakerTemplates);
  }
};

// src/services/TestRunnerService.ts
import { spawn } from "child_process";
var TestRunnerService = class {
  async runVitest(projectPath, testPattern, watch = false) {
    const args = ["vitest", "run"];
    if (testPattern) {
      args.push(testPattern);
    }
    return this.runTestCommand(projectPath, "npx", args);
  }
  async runJest(projectPath, testPattern, watch = false) {
    const args = ["jest", "--no-coverage"];
    if (testPattern) {
      args.push("--testPathPattern", testPattern);
    }
    if (!watch) {
      args.push("--runInBand");
    }
    return this.runTestCommand(projectPath, "npx", args);
  }
  async runTestCommand(cwd, command, args) {
    return new Promise((resolve) => {
      let output = "";
      const startTime = Date.now();
      const proc = spawn(command, args, {
        cwd,
        shell: true,
        env: { ...process.env, FORCE_COLOR: "0" }
      });
      proc.stdout?.on("data", (data) => {
        output += data.toString();
      });
      proc.stderr?.on("data", (data) => {
        output += data.toString();
      });
      proc.on("close", (code) => {
        const duration = Date.now() - startTime;
        const result = this.parseTestOutput(output, code === 0, duration);
        resolve(result);
      });
      proc.on("error", (error) => {
        resolve({
          success: false,
          output: `Error running tests: ${error.message}`,
          testFiles: [],
          passed: 0,
          failed: 0,
          skipped: 0,
          duration: Date.now() - startTime
        });
      });
    });
  }
  parseTestOutput(output, success, duration) {
    const passedMatch = output.match(/(\d+)\s+(?:passed|passing)/i);
    const failedMatch = output.match(/(\d+)\s+(?:failed|failing)/i);
    const skippedMatch = output.match(/(\d+)\s+skipped/i);
    const testFileMatches = output.matchAll(/(?:✓|✗|PASS|FAIL)\s+([^\s\n]+)/g);
    const testFiles = [...testFileMatches].map((m) => m[1]).filter(Boolean);
    return {
      success,
      output,
      testFiles,
      passed: passedMatch ? parseInt(passedMatch[1], 10) : 0,
      failed: failedMatch ? parseInt(failedMatch[1], 10) : 0,
      skipped: skippedMatch ? parseInt(skippedMatch[1], 10) : 0,
      duration
    };
  }
  async detectTestFramework(projectPath) {
    const fs = await import("fs/promises");
    try {
      const packageJson = await fs.readFile(`${projectPath}/package.json`, "utf-8");
      const pkg = JSON.parse(packageJson);
      if (pkg.devDependencies?.vitest || pkg.dependencies?.vitest) {
        return "vitest";
      }
      if (pkg.devDependencies?.jest || pkg.dependencies?.jest) {
        return "jest";
      }
      const scripts = pkg.scripts || {};
      if (scripts.test?.includes("vitest")) {
        return "vitest";
      }
      if (scripts.test?.includes("jest")) {
        return "jest";
      }
      return "none";
    } catch {
      return "none";
    }
  }
};

// src/services/AssertionService.ts
var AssertionService = class {
  async assertEqual(actual, expected, message) {
    const actualStr = typeof actual === "object" ? JSON.stringify(actual, null, 2) : String(actual);
    const expectedStr = typeof expected === "object" ? JSON.stringify(expected, null, 2) : String(expected);
    if (this.deepEqual(actual, expected)) {
      return {
        passed: true,
        message: message || "Assertion passed: values are equal"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: values are not equal",
      details: {
        expected,
        actual,
        diff: this.computeDiff(expectedStr, actualStr)
      }
    };
  }
  async assertNotEqual(actual, expected, message) {
    if (!this.deepEqual(actual, expected)) {
      return {
        passed: true,
        message: message || "Assertion passed: values are not equal"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: values are equal",
      details: {
        expected,
        actual
      }
    };
  }
  async assertTrue(value, message) {
    if (value === true) {
      return {
        passed: true,
        message: message || "Assertion passed: value is true"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: value is not true",
      details: {
        expected: true,
        actual: value
      }
    };
  }
  async assertFalse(value, message) {
    if (value === false) {
      return {
        passed: true,
        message: message || "Assertion passed: value is false"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: value is not false",
      details: {
        expected: false,
        actual: value
      }
    };
  }
  async assertNull(value, message) {
    if (value === null) {
      return {
        passed: true,
        message: message || "Assertion passed: value is null"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: value is not null",
      details: {
        expected: null,
        actual: value
      }
    };
  }
  async assertNotNull(value, message) {
    if (value !== null) {
      return {
        passed: true,
        message: message || "Assertion passed: value is not null"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: value is null",
      details: {
        expected: "not null",
        actual: null
      }
    };
  }
  async assertContains(haystack, needle, message) {
    const haystackStr = typeof haystack === "string" ? haystack : JSON.stringify(haystack);
    const needleStr = typeof needle === "string" ? needle : JSON.stringify(needle);
    if (haystackStr.includes(needleStr)) {
      return {
        passed: true,
        message: message || "Assertion passed: value contains needle"
      };
    }
    return {
      passed: false,
      message: message || "Assertion failed: value does not contain needle",
      details: {
        expected: `to contain: ${needleStr}`,
        actual: haystackStr
      }
    };
  }
  async assertThrows(fn, errorType, message) {
    try {
      const func = new Function("return " + fn)();
      await func();
      return {
        passed: false,
        message: message || "Assertion failed: function did not throw"
      };
    } catch (error) {
      if (!errorType) {
        return {
          passed: true,
          message: message || "Assertion passed: function threw an error"
        };
      }
      const errorName = error instanceof Error ? error.constructor.name : String(error);
      if (errorName === errorType || errorName.includes(errorType)) {
        return {
          passed: true,
          message: message || `Assertion passed: function threw ${errorType}`
        };
      }
      return {
        passed: false,
        message: message || `Assertion failed: function threw ${errorName} instead of ${errorType}`,
        details: {
          expected: errorType,
          actual: errorName
        }
      };
    }
  }
  async assertType(value, expectedType, message) {
    const actualType = Array.isArray(value) ? "array" : typeof value;
    if (actualType === expectedType) {
      return {
        passed: true,
        message: message || `Assertion passed: value is of type ${expectedType}`
      };
    }
    return {
      passed: false,
      message: message || `Assertion failed: value is of type ${actualType}, expected ${expectedType}`,
      details: {
        expected: expectedType,
        actual: actualType
      }
    };
  }
  async assertGreaterThan(actual, expected, message) {
    if (actual > expected) {
      return {
        passed: true,
        message: message || `Assertion passed: ${actual} > ${expected}`
      };
    }
    return {
      passed: false,
      message: message || `Assertion failed: ${actual} is not greater than ${expected}`,
      details: {
        expected: `> ${expected}`,
        actual
      }
    };
  }
  async assertLessThan(actual, expected, message) {
    if (actual < expected) {
      return {
        passed: true,
        message: message || `Assertion passed: ${actual} < ${expected}`
      };
    }
    return {
      passed: false,
      message: message || `Assertion failed: ${actual} is not less than ${expected}`,
      details: {
        expected: `< ${expected}`,
        actual
      }
    };
  }
  async assertInstanceOf(value, className, message) {
    const actualClassName = value?.constructor?.name || typeof value;
    if (actualClassName === className) {
      return {
        passed: true,
        message: message || `Assertion passed: value is instance of ${className}`
      };
    }
    return {
      passed: false,
      message: message || `Assertion failed: value is instance of ${actualClassName}, expected ${className}`,
      details: {
        expected: className,
        actual: actualClassName
      }
    };
  }
  async assertLength(value, expectedLength, message) {
    const actualLength = Array.isArray(value) || typeof value === "string" ? value.length : Object.keys(value || {}).length;
    if (actualLength === expectedLength) {
      return {
        passed: true,
        message: message || `Assertion passed: length is ${expectedLength}`
      };
    }
    return {
      passed: false,
      message: message || `Assertion failed: length is ${actualLength}, expected ${expectedLength}`,
      details: {
        expected: expectedLength,
        actual: actualLength
      }
    };
  }
  deepEqual(a, b) {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if (typeof a !== "object" || typeof b !== "object") return false;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((key) => this.deepEqual(a[key], b[key]));
  }
  computeDiff(expected, actual) {
    const expectedLines = expected.split("\n");
    const actualLines = actual.split("\n");
    const diffLines = [];
    const maxLen = Math.max(expectedLines.length, actualLines.length);
    for (let i = 0; i < maxLen; i++) {
      const expectedLine = expectedLines[i];
      const actualLine = actualLines[i];
      if (expectedLine === actualLine) {
        diffLines.push(`  ${expectedLine || ""}`);
      } else {
        if (expectedLine !== void 0) {
          diffLines.push(`- ${expectedLine}`);
        }
        if (actualLine !== void 0) {
          diffLines.push(`+ ${actualLine}`);
        }
      }
    }
    return diffLines.join("\n");
  }
};

// src/index.ts
var TestingToolsServer = class {
  constructor() {
    this.fileSystemScopes = /* @__PURE__ */ new Map();
    this.server = new Server(
      {
        name: "testing-tools-server",
        version: "1.0.0"
      },
      {
        capabilities: {
          tools: {}
        }
      }
    );
    this.snapshotService = new SnapshotService();
    this.fixtureService = new FixtureService();
    this.testRunnerService = new TestRunnerService();
    this.assertionService = new AssertionService();
    this.setupToolHandlers();
    this.server.onerror = (error) => console.error("[MCP Error]", error);
    process.on("SIGINT", async () => {
      await this.server.close();
      process.exit(0);
    });
  }
  getOrCreateScope(scopeId) {
    if (!this.fileSystemScopes.has(scopeId)) {
      this.fileSystemScopes.set(scopeId, new FakeFileSystemProvider());
    }
    return this.fileSystemScopes.get(scopeId);
  }
  setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        // File System Mocking Tools
        {
          name: "create_mock_filesystem",
          description: "Create an isolated in-memory mock filesystem for testing. Returns a scopeId for subsequent operations.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: {
                type: "string",
                description: "Unique identifier for this mock filesystem scope. If not provided, a UUID will be generated."
              }
            }
          }
        },
        {
          name: "mock_file_write",
          description: "Write content to a file in the mock filesystem.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "The scope ID from create_mock_filesystem" },
              path: { type: "string", description: "File path to write to" },
              content: { type: "string", description: "Content to write to the file" }
            },
            required: ["scopeId", "path", "content"]
          }
        },
        {
          name: "mock_file_read",
          description: "Read content from a file in the mock filesystem.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "The scope ID from create_mock_filesystem" },
              path: { type: "string", description: "File path to read" }
            },
            required: ["scopeId", "path"]
          }
        },
        {
          name: "mock_file_exists",
          description: "Check if a file exists in the mock filesystem.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "The scope ID from create_mock_filesystem" },
              path: { type: "string", description: "File path to check" }
            },
            required: ["scopeId", "path"]
          }
        },
        {
          name: "mock_file_delete",
          description: "Delete a file from the mock filesystem.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "The scope ID from create_mock_filesystem" },
              path: { type: "string", description: "File path to delete" }
            },
            required: ["scopeId", "path"]
          }
        },
        {
          name: "mock_file_list",
          description: "List files in a directory in the mock filesystem.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "The scope ID from create_mock_filesystem" },
              path: { type: "string", description: "Directory path to list" }
            },
            required: ["scopeId", "path"]
          }
        },
        // Snapshot Testing Tools
        {
          name: "create_snapshot",
          description: "Create a snapshot of data for comparison in tests.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "Scope ID for isolating test data" },
              name: { type: "string", description: "Name for the snapshot" },
              data: { type: "string", description: "Data to snapshot (JSON string or plain text)" }
            },
            required: ["scopeId", "name", "data"]
          }
        },
        {
          name: "compare_snapshot",
          description: "Compare data against an existing snapshot.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "Scope ID for isolating test data" },
              name: { type: "string", description: "Name of the snapshot to compare against" },
              data: { type: "string", description: "Data to compare (JSON string or plain text)" }
            },
            required: ["scopeId", "name", "data"]
          }
        },
        {
          name: "update_snapshot",
          description: "Update an existing snapshot with new data.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "Scope ID for isolating test data" },
              name: { type: "string", description: "Name of the snapshot to update" },
              data: { type: "string", description: "New data for the snapshot" }
            },
            required: ["scopeId", "name", "data"]
          }
        },
        {
          name: "list_snapshots",
          description: "List all snapshots in a scope.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "Scope ID to list snapshots from" }
            },
            required: ["scopeId"]
          }
        },
        // Fixture Generation Tools
        {
          name: "generate_fixture",
          description: "Generate test fixture data from a JSON schema. Supports faker templates like name.firstName, internet.email, etc.",
          inputSchema: {
            type: "object",
            properties: {
              schema: {
                type: "object",
                description: "JSON schema describing the fixture structure",
                properties: {
                  type: { type: "string", enum: ["object", "array", "string", "number", "boolean", "null"] },
                  properties: { type: "object" },
                  items: { type: "object" },
                  minItems: { type: "number" },
                  maxItems: { type: "number" },
                  enum: { type: "array" },
                  default: {},
                  faker: { type: "string", description: "Faker template like name.firstName, internet.email" }
                },
                required: ["type"]
              }
            },
            required: ["schema"]
          }
        },
        {
          name: "generate_fixture_array",
          description: "Generate an array of test fixtures from a schema.",
          inputSchema: {
            type: "object",
            properties: {
              schema: { type: "object", description: "JSON schema describing each fixture" },
              count: { type: "number", description: "Number of fixtures to generate" }
            },
            required: ["schema", "count"]
          }
        },
        {
          name: "list_faker_templates",
          description: "List all available faker templates for fixture generation.",
          inputSchema: { type: "object", properties: {} }
        },
        // Test Runner Tools
        {
          name: "run_vitest",
          description: "Run Vitest tests in a project directory.",
          inputSchema: {
            type: "object",
            properties: {
              projectPath: { type: "string", description: "Path to the project directory" },
              testPattern: { type: "string", description: "Optional pattern to match test files" }
            },
            required: ["projectPath"]
          }
        },
        {
          name: "run_jest",
          description: "Run Jest tests in a project directory.",
          inputSchema: {
            type: "object",
            properties: {
              projectPath: { type: "string", description: "Path to the project directory" },
              testPattern: { type: "string", description: "Optional pattern to match test files" }
            },
            required: ["projectPath"]
          }
        },
        {
          name: "detect_test_framework",
          description: "Detect the test framework (Vitest or Jest) used in a project.",
          inputSchema: {
            type: "object",
            properties: {
              projectPath: { type: "string", description: "Path to the project directory" }
            },
            required: ["projectPath"]
          }
        },
        // Assertion Tools
        {
          name: "assert_equal",
          description: "Assert that two values are deeply equal.",
          inputSchema: {
            type: "object",
            properties: {
              actual: { description: "The actual value" },
              expected: { description: "The expected value" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["actual", "expected"]
          }
        },
        {
          name: "assert_true",
          description: "Assert that a value is true.",
          inputSchema: {
            type: "object",
            properties: {
              value: { type: "boolean", description: "The value to check" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["value"]
          }
        },
        {
          name: "assert_false",
          description: "Assert that a value is false.",
          inputSchema: {
            type: "object",
            properties: {
              value: { type: "boolean", description: "The value to check" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["value"]
          }
        },
        {
          name: "assert_null",
          description: "Assert that a value is null.",
          inputSchema: {
            type: "object",
            properties: {
              value: { description: "The value to check" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["value"]
          }
        },
        {
          name: "assert_contains",
          description: "Assert that a value contains another value.",
          inputSchema: {
            type: "object",
            properties: {
              haystack: { description: "The value to search in" },
              needle: { description: "The value to search for" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["haystack", "needle"]
          }
        },
        {
          name: "assert_type",
          description: "Assert that a value is of a specific type.",
          inputSchema: {
            type: "object",
            properties: {
              value: { description: "The value to check" },
              expectedType: { type: "string", enum: ["string", "number", "boolean", "object", "array", "function", "undefined", "null"] },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["value", "expectedType"]
          }
        },
        {
          name: "assert_greater_than",
          description: "Assert that a number is greater than another.",
          inputSchema: {
            type: "object",
            properties: {
              actual: { type: "number", description: "The actual value" },
              expected: { type: "number", description: "The value to compare against" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["actual", "expected"]
          }
        },
        {
          name: "assert_less_than",
          description: "Assert that a number is less than another.",
          inputSchema: {
            type: "object",
            properties: {
              actual: { type: "number", description: "The actual value" },
              expected: { type: "number", description: "The value to compare against" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["actual", "expected"]
          }
        },
        {
          name: "assert_length",
          description: "Assert that a value has a specific length.",
          inputSchema: {
            type: "object",
            properties: {
              value: { description: "The value to check (string, array, or object)" },
              expectedLength: { type: "number", description: "The expected length" },
              message: { type: "string", description: "Optional custom message" }
            },
            required: ["value", "expectedLength"]
          }
        },
        // Cleanup Tools
        {
          name: "cleanup_scope",
          description: "Clean up all test data (mock files and snapshots) for a scope.",
          inputSchema: {
            type: "object",
            properties: {
              scopeId: { type: "string", description: "The scope ID to clean up" }
            },
            required: ["scopeId"]
          }
        }
      ]
    }));
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      try {
        switch (name) {
          // File System Mocking
          case "create_mock_filesystem": {
            const scopeId = args?.scopeId || `scope-${Date.now()}-${Math.random().toString(36).slice(2)}`;
            this.getOrCreateScope(scopeId);
            return {
              content: [{ type: "text", text: JSON.stringify({ scopeId, message: "Mock filesystem created" }) }]
            };
          }
          case "mock_file_write": {
            const scope = this.fileSystemScopes.get(args?.scopeId);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, "Scope not found. Create it first with create_mock_filesystem.");
            await scope.writeFile(args.path, args.content);
            return { content: [{ type: "text", text: JSON.stringify({ success: true, path: args.path }) }] };
          }
          case "mock_file_read": {
            const scope = this.fileSystemScopes.get(args?.scopeId);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, "Scope not found.");
            const content = await scope.readFile(args.path);
            return { content: [{ type: "text", text: content }] };
          }
          case "mock_file_exists": {
            const scope = this.fileSystemScopes.get(args?.scopeId);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, "Scope not found.");
            const exists = await scope.exists(args.path);
            return { content: [{ type: "text", text: JSON.stringify({ exists }) }] };
          }
          case "mock_file_delete": {
            const scope = this.fileSystemScopes.get(args?.scopeId);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, "Scope not found.");
            await scope.delete(args.path);
            return { content: [{ type: "text", text: JSON.stringify({ success: true }) }] };
          }
          case "mock_file_list": {
            const scope = this.fileSystemScopes.get(args?.scopeId);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, "Scope not found.");
            const files = await scope.readdir(args.path);
            return { content: [{ type: "text", text: JSON.stringify({ files }) }] };
          }
          // Snapshot Testing
          case "create_snapshot": {
            const snapshot = await this.snapshotService.createSnapshot(args.scopeId, args.name, args.data);
            return { content: [{ type: "text", text: JSON.stringify(snapshot) }] };
          }
          case "compare_snapshot": {
            const result = await this.snapshotService.compareSnapshot(args.scopeId, args.name, args.data);
            return { content: [{ type: "text", text: JSON.stringify(result) }] };
          }
          case "update_snapshot": {
            const snapshot = await this.snapshotService.updateSnapshot(args.scopeId, args.name, args.data);
            return { content: [{ type: "text", text: JSON.stringify(snapshot) }] };
          }
          case "list_snapshots": {
            const snapshots = await this.snapshotService.listSnapshots(args.scopeId);
            return { content: [{ type: "text", text: JSON.stringify(snapshots) }] };
          }
          // Fixture Generation
          case "generate_fixture": {
            const fixture = await this.fixtureService.generateFixture(args.schema);
            return { content: [{ type: "text", text: JSON.stringify(fixture, null, 2) }] };
          }
          case "generate_fixture_array": {
            const fixtures = await this.fixtureService.generateFixtureArray(args.schema, args.count);
            return { content: [{ type: "text", text: JSON.stringify(fixtures, null, 2) }] };
          }
          case "list_faker_templates": {
            const templates = this.fixtureService.getAvailableFakerTemplates();
            return { content: [{ type: "text", text: JSON.stringify({ templates }) }] };
          }
          // Test Runner
          case "run_vitest": {
            const result = await this.testRunnerService.runVitest(args.projectPath, args?.testPattern);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "run_jest": {
            const result = await this.testRunnerService.runJest(args.projectPath, args?.testPattern);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "detect_test_framework": {
            const framework = await this.testRunnerService.detectTestFramework(args.projectPath);
            return { content: [{ type: "text", text: JSON.stringify({ framework }) }] };
          }
          // Assertions
          case "assert_equal": {
            const result = await this.assertionService.assertEqual(args.actual, args.expected, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_true": {
            const result = await this.assertionService.assertTrue(args.value, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_false": {
            const result = await this.assertionService.assertFalse(args.value, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_null": {
            const result = await this.assertionService.assertNull(args.value, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_contains": {
            const result = await this.assertionService.assertContains(args.haystack, args.needle, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_type": {
            const result = await this.assertionService.assertType(args.value, args.expectedType, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_greater_than": {
            const result = await this.assertionService.assertGreaterThan(args.actual, args.expected, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_less_than": {
            const result = await this.assertionService.assertLessThan(args.actual, args.expected, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          case "assert_length": {
            const result = await this.assertionService.assertLength(args.value, args.expectedLength, args?.message);
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
          }
          // Cleanup
          case "cleanup_scope": {
            const scopeId = args.scopeId;
            this.fileSystemScopes.delete(scopeId);
            await this.snapshotService.clearScope(scopeId);
            return { content: [{ type: "text", text: JSON.stringify({ success: true, message: `Scope ${scopeId} cleaned up` }) }] };
          }
          default:
            throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${name}`);
        }
      } catch (error) {
        if (error instanceof McpError) throw error;
        return {
          content: [{ type: "text", text: `Error: ${error instanceof Error ? error.message : String(error)}` }],
          isError: true
        };
      }
    });
  }
  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Testing Tools MCP server running on stdio");
  }
};
var server = new TestingToolsServer();
server.run().catch(console.error);

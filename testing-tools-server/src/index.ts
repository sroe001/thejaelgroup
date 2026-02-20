#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';

import { FakeFileSystemProvider } from './adapters/FakeFileSystemProvider.js';
import { SnapshotService } from './services/SnapshotService.js';
import { FixtureService } from './services/FixtureService.js';
import { TestRunnerService } from './services/TestRunnerService.js';
import { AssertionService } from './services/AssertionService.js';

class TestingToolsServer {
  private server: Server;
  private fileSystemScopes: Map<string, FakeFileSystemProvider> = new Map();
  private snapshotService: SnapshotService;
  private fixtureService: FixtureService;
  private testRunnerService: TestRunnerService;
  private assertionService: AssertionService;

  constructor() {
    this.server = new Server(
      {
        name: 'testing-tools-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.snapshotService = new SnapshotService();
    this.fixtureService = new FixtureService();
    this.testRunnerService = new TestRunnerService();
    this.assertionService = new AssertionService();

    this.setupToolHandlers();

    this.server.onerror = (error) => console.error('[MCP Error]', error);
    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  private getOrCreateScope(scopeId: string): FakeFileSystemProvider {
    if (!this.fileSystemScopes.has(scopeId)) {
      this.fileSystemScopes.set(scopeId, new FakeFileSystemProvider());
    }
    return this.fileSystemScopes.get(scopeId)!;
  }

  private setupToolHandlers(): void {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        // File System Mocking Tools
        {
          name: 'create_mock_filesystem',
          description: 'Create an isolated in-memory mock filesystem for testing. Returns a scopeId for subsequent operations.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: {
                type: 'string',
                description: 'Unique identifier for this mock filesystem scope. If not provided, a UUID will be generated.',
              },
            },
          },
        },
        {
          name: 'mock_file_write',
          description: 'Write content to a file in the mock filesystem.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'The scope ID from create_mock_filesystem' },
              path: { type: 'string', description: 'File path to write to' },
              content: { type: 'string', description: 'Content to write to the file' },
            },
            required: ['scopeId', 'path', 'content'],
          },
        },
        {
          name: 'mock_file_read',
          description: 'Read content from a file in the mock filesystem.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'The scope ID from create_mock_filesystem' },
              path: { type: 'string', description: 'File path to read' },
            },
            required: ['scopeId', 'path'],
          },
        },
        {
          name: 'mock_file_exists',
          description: 'Check if a file exists in the mock filesystem.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'The scope ID from create_mock_filesystem' },
              path: { type: 'string', description: 'File path to check' },
            },
            required: ['scopeId', 'path'],
          },
        },
        {
          name: 'mock_file_delete',
          description: 'Delete a file from the mock filesystem.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'The scope ID from create_mock_filesystem' },
              path: { type: 'string', description: 'File path to delete' },
            },
            required: ['scopeId', 'path'],
          },
        },
        {
          name: 'mock_file_list',
          description: 'List files in a directory in the mock filesystem.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'The scope ID from create_mock_filesystem' },
              path: { type: 'string', description: 'Directory path to list' },
            },
            required: ['scopeId', 'path'],
          },
        },
        // Snapshot Testing Tools
        {
          name: 'create_snapshot',
          description: 'Create a snapshot of data for comparison in tests.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'Scope ID for isolating test data' },
              name: { type: 'string', description: 'Name for the snapshot' },
              data: { type: 'string', description: 'Data to snapshot (JSON string or plain text)' },
            },
            required: ['scopeId', 'name', 'data'],
          },
        },
        {
          name: 'compare_snapshot',
          description: 'Compare data against an existing snapshot.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'Scope ID for isolating test data' },
              name: { type: 'string', description: 'Name of the snapshot to compare against' },
              data: { type: 'string', description: 'Data to compare (JSON string or plain text)' },
            },
            required: ['scopeId', 'name', 'data'],
          },
        },
        {
          name: 'update_snapshot',
          description: 'Update an existing snapshot with new data.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'Scope ID for isolating test data' },
              name: { type: 'string', description: 'Name of the snapshot to update' },
              data: { type: 'string', description: 'New data for the snapshot' },
            },
            required: ['scopeId', 'name', 'data'],
          },
        },
        {
          name: 'list_snapshots',
          description: 'List all snapshots in a scope.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'Scope ID to list snapshots from' },
            },
            required: ['scopeId'],
          },
        },
        // Fixture Generation Tools
        {
          name: 'generate_fixture',
          description: 'Generate test fixture data from a JSON schema. Supports faker templates like name.firstName, internet.email, etc.',
          inputSchema: {
            type: 'object',
            properties: {
              schema: {
                type: 'object',
                description: 'JSON schema describing the fixture structure',
                properties: {
                  type: { type: 'string', enum: ['object', 'array', 'string', 'number', 'boolean', 'null'] },
                  properties: { type: 'object' },
                  items: { type: 'object' },
                  minItems: { type: 'number' },
                  maxItems: { type: 'number' },
                  enum: { type: 'array' },
                  default: {},
                  faker: { type: 'string', description: 'Faker template like name.firstName, internet.email' },
                },
                required: ['type'],
              },
            },
            required: ['schema'],
          },
        },
        {
          name: 'generate_fixture_array',
          description: 'Generate an array of test fixtures from a schema.',
          inputSchema: {
            type: 'object',
            properties: {
              schema: { type: 'object', description: 'JSON schema describing each fixture' },
              count: { type: 'number', description: 'Number of fixtures to generate' },
            },
            required: ['schema', 'count'],
          },
        },
        {
          name: 'list_faker_templates',
          description: 'List all available faker templates for fixture generation.',
          inputSchema: { type: 'object', properties: {} },
        },
        // Test Runner Tools
        {
          name: 'run_vitest',
          description: 'Run Vitest tests in a project directory.',
          inputSchema: {
            type: 'object',
            properties: {
              projectPath: { type: 'string', description: 'Path to the project directory' },
              testPattern: { type: 'string', description: 'Optional pattern to match test files' },
            },
            required: ['projectPath'],
          },
        },
        {
          name: 'run_jest',
          description: 'Run Jest tests in a project directory.',
          inputSchema: {
            type: 'object',
            properties: {
              projectPath: { type: 'string', description: 'Path to the project directory' },
              testPattern: { type: 'string', description: 'Optional pattern to match test files' },
            },
            required: ['projectPath'],
          },
        },
        {
          name: 'detect_test_framework',
          description: 'Detect the test framework (Vitest or Jest) used in a project.',
          inputSchema: {
            type: 'object',
            properties: {
              projectPath: { type: 'string', description: 'Path to the project directory' },
            },
            required: ['projectPath'],
          },
        },
        // Assertion Tools
        {
          name: 'assert_equal',
          description: 'Assert that two values are deeply equal.',
          inputSchema: {
            type: 'object',
            properties: {
              actual: { description: 'The actual value' },
              expected: { description: 'The expected value' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['actual', 'expected'],
          },
        },
        {
          name: 'assert_true',
          description: 'Assert that a value is true.',
          inputSchema: {
            type: 'object',
            properties: {
              value: { type: 'boolean', description: 'The value to check' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['value'],
          },
        },
        {
          name: 'assert_false',
          description: 'Assert that a value is false.',
          inputSchema: {
            type: 'object',
            properties: {
              value: { type: 'boolean', description: 'The value to check' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['value'],
          },
        },
        {
          name: 'assert_null',
          description: 'Assert that a value is null.',
          inputSchema: {
            type: 'object',
            properties: {
              value: { description: 'The value to check' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['value'],
          },
        },
        {
          name: 'assert_contains',
          description: 'Assert that a value contains another value.',
          inputSchema: {
            type: 'object',
            properties: {
              haystack: { description: 'The value to search in' },
              needle: { description: 'The value to search for' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['haystack', 'needle'],
          },
        },
        {
          name: 'assert_type',
          description: 'Assert that a value is of a specific type.',
          inputSchema: {
            type: 'object',
            properties: {
              value: { description: 'The value to check' },
              expectedType: { type: 'string', enum: ['string', 'number', 'boolean', 'object', 'array', 'function', 'undefined', 'null'] },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['value', 'expectedType'],
          },
        },
        {
          name: 'assert_greater_than',
          description: 'Assert that a number is greater than another.',
          inputSchema: {
            type: 'object',
            properties: {
              actual: { type: 'number', description: 'The actual value' },
              expected: { type: 'number', description: 'The value to compare against' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['actual', 'expected'],
          },
        },
        {
          name: 'assert_less_than',
          description: 'Assert that a number is less than another.',
          inputSchema: {
            type: 'object',
            properties: {
              actual: { type: 'number', description: 'The actual value' },
              expected: { type: 'number', description: 'The value to compare against' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['actual', 'expected'],
          },
        },
        {
          name: 'assert_length',
          description: 'Assert that a value has a specific length.',
          inputSchema: {
            type: 'object',
            properties: {
              value: { description: 'The value to check (string, array, or object)' },
              expectedLength: { type: 'number', description: 'The expected length' },
              message: { type: 'string', description: 'Optional custom message' },
            },
            required: ['value', 'expectedLength'],
          },
        },
        // Cleanup Tools
        {
          name: 'cleanup_scope',
          description: 'Clean up all test data (mock files and snapshots) for a scope.',
          inputSchema: {
            type: 'object',
            properties: {
              scopeId: { type: 'string', description: 'The scope ID to clean up' },
            },
            required: ['scopeId'],
          },
        },
      ],
    }));

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          // File System Mocking
          case 'create_mock_filesystem': {
            const scopeId = (args?.scopeId as string) || `scope-${Date.now()}-${Math.random().toString(36).slice(2)}`;
            this.getOrCreateScope(scopeId);
            return {
              content: [{ type: 'text', text: JSON.stringify({ scopeId, message: 'Mock filesystem created' }) }],
            };
          }
          case 'mock_file_write': {
            const scope = this.fileSystemScopes.get(args?.scopeId as string);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, 'Scope not found. Create it first with create_mock_filesystem.');
            await scope.writeFile(args!.path as string, args!.content as string);
            return { content: [{ type: 'text', text: JSON.stringify({ success: true, path: args!.path }) }] };
          }
          case 'mock_file_read': {
            const scope = this.fileSystemScopes.get(args?.scopeId as string);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, 'Scope not found.');
            const content = await scope.readFile(args!.path as string);
            return { content: [{ type: 'text', text: content }] };
          }
          case 'mock_file_exists': {
            const scope = this.fileSystemScopes.get(args?.scopeId as string);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, 'Scope not found.');
            const exists = await scope.exists(args!.path as string);
            return { content: [{ type: 'text', text: JSON.stringify({ exists }) }] };
          }
          case 'mock_file_delete': {
            const scope = this.fileSystemScopes.get(args?.scopeId as string);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, 'Scope not found.');
            await scope.delete(args!.path as string);
            return { content: [{ type: 'text', text: JSON.stringify({ success: true }) }] };
          }
          case 'mock_file_list': {
            const scope = this.fileSystemScopes.get(args?.scopeId as string);
            if (!scope) throw new McpError(ErrorCode.InvalidParams, 'Scope not found.');
            const files = await scope.readdir(args!.path as string);
            return { content: [{ type: 'text', text: JSON.stringify({ files }) }] };
          }

          // Snapshot Testing
          case 'create_snapshot': {
            const snapshot = await this.snapshotService.createSnapshot(args!.scopeId as string, args!.name as string, args!.data as string);
            return { content: [{ type: 'text', text: JSON.stringify(snapshot) }] };
          }
          case 'compare_snapshot': {
            const result = await this.snapshotService.compareSnapshot(args!.scopeId as string, args!.name as string, args!.data as string);
            return { content: [{ type: 'text', text: JSON.stringify(result) }] };
          }
          case 'update_snapshot': {
            const snapshot = await this.snapshotService.updateSnapshot(args!.scopeId as string, args!.name as string, args!.data as string);
            return { content: [{ type: 'text', text: JSON.stringify(snapshot) }] };
          }
          case 'list_snapshots': {
            const snapshots = await this.snapshotService.listSnapshots(args!.scopeId as string);
            return { content: [{ type: 'text', text: JSON.stringify(snapshots) }] };
          }

          // Fixture Generation
          case 'generate_fixture': {
            const fixture = await this.fixtureService.generateFixture(args!.schema as any);
            return { content: [{ type: 'text', text: JSON.stringify(fixture, null, 2) }] };
          }
          case 'generate_fixture_array': {
            const fixtures = await this.fixtureService.generateFixtureArray(args!.schema as any, args!.count as number);
            return { content: [{ type: 'text', text: JSON.stringify(fixtures, null, 2) }] };
          }
          case 'list_faker_templates': {
            const templates = this.fixtureService.getAvailableFakerTemplates();
            return { content: [{ type: 'text', text: JSON.stringify({ templates }) }] };
          }

          // Test Runner
          case 'run_vitest': {
            const result = await this.testRunnerService.runVitest(args!.projectPath as string, args?.testPattern as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'run_jest': {
            const result = await this.testRunnerService.runJest(args!.projectPath as string, args?.testPattern as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'detect_test_framework': {
            const framework = await this.testRunnerService.detectTestFramework(args!.projectPath as string);
            return { content: [{ type: 'text', text: JSON.stringify({ framework }) }] };
          }

          // Assertions
          case 'assert_equal': {
            const result = await this.assertionService.assertEqual(args!.actual, args!.expected, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_true': {
            const result = await this.assertionService.assertTrue(args!.value as boolean, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_false': {
            const result = await this.assertionService.assertFalse(args!.value as boolean, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_null': {
            const result = await this.assertionService.assertNull(args!.value, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_contains': {
            const result = await this.assertionService.assertContains(args!.haystack, args!.needle, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_type': {
            const result = await this.assertionService.assertType(args!.value, args!.expectedType as string, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_greater_than': {
            const result = await this.assertionService.assertGreaterThan(args!.actual as number, args!.expected as number, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_less_than': {
            const result = await this.assertionService.assertLessThan(args!.actual as number, args!.expected as number, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }
          case 'assert_length': {
            const result = await this.assertionService.assertLength(args!.value, args!.expectedLength as number, args?.message as string);
            return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
          }

          // Cleanup
          case 'cleanup_scope': {
            const scopeId = args!.scopeId as string;
            this.fileSystemScopes.delete(scopeId);
            await this.snapshotService.clearScope(scopeId);
            return { content: [{ type: 'text', text: JSON.stringify({ success: true, message: `Scope ${scopeId} cleaned up` }) }] };
          }

          default:
            throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${name}`);
        }
      } catch (error) {
        if (error instanceof McpError) throw error;
        return {
          content: [{ type: 'text', text: `Error: ${error instanceof Error ? error.message : String(error)}` }],
          isError: true,
        };
      }
    });
  }

  async run(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Testing Tools MCP server running on stdio');
  }
}

const server = new TestingToolsServer();
server.run().catch(console.error);
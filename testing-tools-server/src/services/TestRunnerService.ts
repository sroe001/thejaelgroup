import { spawn } from 'child_process';

export interface TestResult {
  success: boolean;
  output: string;
  testFiles: string[];
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
}

export class TestRunnerService {
  async runVitest(projectPath: string, testPattern?: string, watch: boolean = false): Promise<TestResult> {
    const args = ['vitest', 'run'];
    
    if (testPattern) {
      args.push(testPattern);
    }
    
    return this.runTestCommand(projectPath, 'npx', args);
  }

  async runJest(projectPath: string, testPattern?: string, watch: boolean = false): Promise<TestResult> {
    const args = ['jest', '--no-coverage'];
    
    if (testPattern) {
      args.push('--testPathPattern', testPattern);
    }
    
    if (!watch) {
      args.push('--runInBand');
    }
    
    return this.runTestCommand(projectPath, 'npx', args);
  }

  private async runTestCommand(cwd: string, command: string, args: string[]): Promise<TestResult> {
    return new Promise((resolve) => {
      let output = '';
      const startTime = Date.now();

      const proc = spawn(command, args, {
        cwd,
        shell: true,
        env: { ...process.env, FORCE_COLOR: '0' },
      });

      proc.stdout?.on('data', (data) => {
        output += data.toString();
      });

      proc.stderr?.on('data', (data) => {
        output += data.toString();
      });

      proc.on('close', (code) => {
        const duration = Date.now() - startTime;
        const result = this.parseTestOutput(output, code === 0, duration);
        resolve(result);
      });

      proc.on('error', (error) => {
        resolve({
          success: false,
          output: `Error running tests: ${error.message}`,
          testFiles: [],
          passed: 0,
          failed: 0,
          skipped: 0,
          duration: Date.now() - startTime,
        });
      });
    });
  }

  private parseTestOutput(output: string, success: boolean, duration: number): TestResult {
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
      duration,
    };
  }

  async detectTestFramework(projectPath: string): Promise<'vitest' | 'jest' | 'none'> {
    const fs = await import('fs/promises');
    
    try {
      const packageJson = await fs.readFile(`${projectPath}/package.json`, 'utf-8');
      const pkg = JSON.parse(packageJson);

      if (pkg.devDependencies?.vitest || pkg.dependencies?.vitest) {
        return 'vitest';
      }
      if (pkg.devDependencies?.jest || pkg.dependencies?.jest) {
        return 'jest';
      }

      const scripts = pkg.scripts || {};
      if (scripts.test?.includes('vitest')) {
        return 'vitest';
      }
      if (scripts.test?.includes('jest')) {
        return 'jest';
      }

      return 'none';
    } catch {
      return 'none';
    }
  }
}
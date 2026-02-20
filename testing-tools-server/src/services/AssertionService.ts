export interface AssertionResult {
  passed: boolean;
  message: string;
  details?: {
    expected?: unknown;
    actual?: unknown;
    diff?: string;
  };
}

export class AssertionService {
  async assertEqual(actual: unknown, expected: unknown, message?: string): Promise<AssertionResult> {
    const actualStr = typeof actual === 'object' ? JSON.stringify(actual, null, 2) : String(actual);
    const expectedStr = typeof expected === 'object' ? JSON.stringify(expected, null, 2) : String(expected);

    if (this.deepEqual(actual, expected)) {
      return {
        passed: true,
        message: message || 'Assertion passed: values are equal',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: values are not equal',
      details: {
        expected,
        actual,
        diff: this.computeDiff(expectedStr, actualStr),
      },
    };
  }

  async assertNotEqual(actual: unknown, expected: unknown, message?: string): Promise<AssertionResult> {
    if (!this.deepEqual(actual, expected)) {
      return {
        passed: true,
        message: message || 'Assertion passed: values are not equal',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: values are equal',
      details: {
        expected,
        actual,
      },
    };
  }

  async assertTrue(value: boolean, message?: string): Promise<AssertionResult> {
    if (value === true) {
      return {
        passed: true,
        message: message || 'Assertion passed: value is true',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: value is not true',
      details: {
        expected: true,
        actual: value,
      },
    };
  }

  async assertFalse(value: boolean, message?: string): Promise<AssertionResult> {
    if (value === false) {
      return {
        passed: true,
        message: message || 'Assertion passed: value is false',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: value is not false',
      details: {
        expected: false,
        actual: value,
      },
    };
  }

  async assertNull(value: unknown, message?: string): Promise<AssertionResult> {
    if (value === null) {
      return {
        passed: true,
        message: message || 'Assertion passed: value is null',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: value is not null',
      details: {
        expected: null,
        actual: value,
      },
    };
  }

  async assertNotNull(value: unknown, message?: string): Promise<AssertionResult> {
    if (value !== null) {
      return {
        passed: true,
        message: message || 'Assertion passed: value is not null',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: value is null',
      details: {
        expected: 'not null',
        actual: null,
      },
    };
  }

  async assertContains(haystack: unknown, needle: unknown, message?: string): Promise<AssertionResult> {
    const haystackStr = typeof haystack === 'string' ? haystack : JSON.stringify(haystack);
    const needleStr = typeof needle === 'string' ? needle : JSON.stringify(needle);

    if (haystackStr.includes(needleStr)) {
      return {
        passed: true,
        message: message || 'Assertion passed: value contains needle',
      };
    }

    return {
      passed: false,
      message: message || 'Assertion failed: value does not contain needle',
      details: {
        expected: `to contain: ${needleStr}`,
        actual: haystackStr,
      },
    };
  }

  async assertThrows(fn: string, errorType?: string, message?: string): Promise<AssertionResult> {
    try {
      const func = new Function('return ' + fn)();
      await func();
      
      return {
        passed: false,
        message: message || 'Assertion failed: function did not throw',
      };
    } catch (error) {
      if (!errorType) {
        return {
          passed: true,
          message: message || 'Assertion passed: function threw an error',
        };
      }

      const errorName = error instanceof Error ? error.constructor.name : String(error);
      if (errorName === errorType || errorName.includes(errorType)) {
        return {
          passed: true,
          message: message || `Assertion passed: function threw ${errorType}`,
        };
      }

      return {
        passed: false,
        message: message || `Assertion failed: function threw ${errorName} instead of ${errorType}`,
        details: {
          expected: errorType,
          actual: errorName,
        },
      };
    }
  }

  async assertType(value: unknown, expectedType: string, message?: string): Promise<AssertionResult> {
    const actualType = Array.isArray(value) ? 'array' : typeof value;

    if (actualType === expectedType) {
      return {
        passed: true,
        message: message || `Assertion passed: value is of type ${expectedType}`,
      };
    }

    return {
      passed: false,
      message: message || `Assertion failed: value is of type ${actualType}, expected ${expectedType}`,
      details: {
        expected: expectedType,
        actual: actualType,
      },
    };
  }

  async assertGreaterThan(actual: number, expected: number, message?: string): Promise<AssertionResult> {
    if (actual > expected) {
      return {
        passed: true,
        message: message || `Assertion passed: ${actual} > ${expected}`,
      };
    }

    return {
      passed: false,
      message: message || `Assertion failed: ${actual} is not greater than ${expected}`,
      details: {
        expected: `> ${expected}`,
        actual,
      },
    };
  }

  async assertLessThan(actual: number, expected: number, message?: string): Promise<AssertionResult> {
    if (actual < expected) {
      return {
        passed: true,
        message: message || `Assertion passed: ${actual} < ${expected}`,
      };
    }

    return {
      passed: false,
      message: message || `Assertion failed: ${actual} is not less than ${expected}`,
      details: {
        expected: `< ${expected}`,
        actual,
      },
    };
  }

  async assertInstanceOf(value: unknown, className: string, message?: string): Promise<AssertionResult> {
    const actualClassName = value?.constructor?.name || typeof value;

    if (actualClassName === className) {
      return {
        passed: true,
        message: message || `Assertion passed: value is instance of ${className}`,
      };
    }

    return {
      passed: false,
      message: message || `Assertion failed: value is instance of ${actualClassName}, expected ${className}`,
      details: {
        expected: className,
        actual: actualClassName,
      },
    };
  }

  async assertLength(value: unknown, expectedLength: number, message?: string): Promise<AssertionResult> {
    const actualLength = Array.isArray(value) || typeof value === 'string' ? value.length : Object.keys(value || {}).length;

    if (actualLength === expectedLength) {
      return {
        passed: true,
        message: message || `Assertion passed: length is ${expectedLength}`,
      };
    }

    return {
      passed: false,
      message: message || `Assertion failed: length is ${actualLength}, expected ${expectedLength}`,
      details: {
        expected: expectedLength,
        actual: actualLength,
      },
    };
  }

  private deepEqual(a: unknown, b: unknown): boolean {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if (typeof a !== 'object' || typeof b !== 'object') return false;

    const keysA = Object.keys(a as object);
    const keysB = Object.keys(b as object);

    if (keysA.length !== keysB.length) return false;

    return keysA.every((key) => this.deepEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]));
  }

  private computeDiff(expected: string, actual: string): string {
    const expectedLines = expected.split('\n');
    const actualLines = actual.split('\n');
    const diffLines: string[] = [];

    const maxLen = Math.max(expectedLines.length, actualLines.length);
    for (let i = 0; i < maxLen; i++) {
      const expectedLine = expectedLines[i];
      const actualLine = actualLines[i];

      if (expectedLine === actualLine) {
        diffLines.push(`  ${expectedLine || ''}`);
      } else {
        if (expectedLine !== undefined) {
          diffLines.push(`- ${expectedLine}`);
        }
        if (actualLine !== undefined) {
          diffLines.push(`+ ${actualLine}`);
        }
      }
    }

    return diffLines.join('\n');
  }
}
export interface FixtureSchema {
  type: 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null';
  properties?: Record<string, FixtureSchema>;
  items?: FixtureSchema;
  minItems?: number;
  maxItems?: number;
  enum?: (string | number | boolean | null)[];
  default?: unknown;
  faker?: string;
}

export class FixtureService {
  private fakerTemplates: Record<string, () => unknown> = {
    'name.firstName': () => this.randomFrom(['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana']),
    'name.lastName': () => this.randomFrom(['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia']),
    'name.fullName': () => `${this.fakerTemplates['name.firstName']()} ${this.fakerTemplates['name.lastName']()}`,
    'internet.email': () => `user${Math.floor(Math.random() * 1000)}@example.com`,
    'internet.url': () => `https://example${Math.floor(Math.random() * 100)}.com`,
    'address.city': () => this.randomFrom(['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix']),
    'address.country': () => this.randomFrom(['USA', 'Canada', 'UK', 'Australia', 'Germany']),
    'phone.number': () => `+1-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
    'date.past': () => new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    'date.future': () => new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    'date.recent': () => new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    'lorem.words': () => 'lorem ipsum dolor sit amet consectetur adipiscing elit',
    'lorem.sentence': () => 'This is a generated sentence for testing purposes.',
    'company.name': () => `${this.randomFrom(['Tech', 'Global', 'Smart', 'Fast', 'Blue'])} ${this.randomFrom(['Corp', 'Inc', 'Solutions', 'Systems', 'Labs'])}`,
    'datatype.uuid': () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    }),
    'random.number': () => Math.floor(Math.random() * 1000),
    'random.float': () => Math.random() * 1000,
    'random.boolean': () => Math.random() > 0.5,
  };

  private randomFrom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  async generateFixture(schema: FixtureSchema): Promise<unknown> {
    return this.generateFromSchema(schema);
  }

  async generateFixtureArray(schema: FixtureSchema, count: number): Promise<unknown[]> {
    return Array.from({ length: count }, () => this.generateFromSchema(schema));
  }

  private generateFromSchema(schema: FixtureSchema): unknown {
    if (schema.default !== undefined) {
      return schema.default;
    }

    if (schema.faker && this.fakerTemplates[schema.faker]) {
      return this.fakerTemplates[schema.faker]();
    }

    if (schema.enum) {
      return this.randomFrom(schema.enum);
    }

    switch (schema.type) {
      case 'string':
        return this.generateString(schema);
      case 'number':
        return this.generateNumber(schema);
      case 'boolean':
        return Math.random() > 0.5;
      case 'null':
        return null;
      case 'array':
        return this.generateArray(schema);
      case 'object':
        return this.generateObject(schema);
      default:
        return null;
    }
  }

  private generateString(schema: FixtureSchema): string {
    if (schema.faker && this.fakerTemplates[schema.faker]) {
      return String(this.fakerTemplates[schema.faker]());
    }
    
    const length = Math.floor(Math.random() * 20) + 5;
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private generateNumber(schema: FixtureSchema): number {
    if (schema.faker && this.fakerTemplates[schema.faker]) {
      return Number(this.fakerTemplates[schema.faker]());
    }
    return Math.floor(Math.random() * 1000);
  }

  private generateArray(schema: FixtureSchema): unknown[] {
    if (!schema.items) {
      return [];
    }

    const minItems = schema.minItems ?? 1;
    const maxItems = schema.maxItems ?? 5;
    const count = Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems;

    return Array.from({ length: count }, () => this.generateFromSchema(schema.items!));
  }

  private generateObject(schema: FixtureSchema): Record<string, unknown> {
    if (!schema.properties) {
      return {};
    }

    const result: Record<string, unknown> = {};
    for (const [key, propSchema] of Object.entries(schema.properties)) {
      result[key] = this.generateFromSchema(propSchema);
    }
    return result;
  }

  addFakerTemplate(name: string, generator: () => unknown): void {
    this.fakerTemplates[name] = generator;
  }

  getAvailableFakerTemplates(): string[] {
    return Object.keys(this.fakerTemplates);
  }
}
import { FileSystemPort } from '../ports/FileSystemPort.js';

export class FakeFileSystemProvider implements FileSystemPort {
  private files: Map<string, string> = new Map();

  async readFile(path: string): Promise<string> {
    const content = this.files.get(path);
    if (content === undefined) {
      throw new Error(`ENOENT: no such file or directory '${path}'`);
    }
    return content;
  }

  async writeFile(path: string, content: string): Promise<void> {
    this.files.set(path, content);
  }

  async exists(path: string): Promise<boolean> {
    return this.files.has(path);
  }

  async delete(path: string): Promise<void> {
    if (!this.files.has(path)) {
      throw new Error(`ENOENT: no such file or directory '${path}'`);
    }
    this.files.delete(path);
  }

  async readdir(path: string): Promise<string[]> {
    const entries: string[] = [];
    for (const filePath of this.files.keys()) {
      if (filePath.startsWith(path)) {
        const remainder = filePath.slice(path.length);
        if (remainder.startsWith('/')) {
          const parts = remainder.slice(1).split('/');
          if (parts[0] && !entries.includes(parts[0])) {
            entries.push(parts[0]);
          }
        }
      }
    }
    return entries;
  }

  async clear(): Promise<void> {
    this.files.clear();
  }

  getAllFiles(): Map<string, string> {
    return new Map(this.files);
  }
}
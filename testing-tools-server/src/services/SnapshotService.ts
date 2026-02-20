export interface Snapshot {
  name: string;
  scopeId: string;
  data: string;
  createdAt: string;
  updatedAt: string;
}

export class SnapshotService {
  private snapshots: Map<string, Snapshot> = new Map();

  private getKey(scopeId: string, name: string): string {
    return `${scopeId}:${name}`;
  }

  async createSnapshot(scopeId: string, name: string, data: string): Promise<Snapshot> {
    const key = this.getKey(scopeId, name);
    const now = new Date().toISOString();
    
    const snapshot: Snapshot = {
      name,
      scopeId,
      data,
      createdAt: now,
      updatedAt: now,
    };
    
    this.snapshots.set(key, snapshot);
    return snapshot;
  }

  async getSnapshot(scopeId: string, name: string): Promise<Snapshot | null> {
    const key = this.getKey(scopeId, name);
    return this.snapshots.get(key) || null;
  }

  async compareSnapshot(scopeId: string, name: string, data: string): Promise<{ matches: boolean; diff?: string; existing?: string }> {
    const existing = await this.getSnapshot(scopeId, name);
    
    if (!existing) {
      return { matches: false, diff: 'Snapshot does not exist' };
    }

    if (existing.data === data) {
      return { matches: true };
    }

    return {
      matches: false,
      diff: this.computeDiff(existing.data, data),
      existing: existing.data,
    };
  }

  async updateSnapshot(scopeId: string, name: string, data: string): Promise<Snapshot> {
    const key = this.getKey(scopeId, name);
    const existing = this.snapshots.get(key);
    
    if (!existing) {
      return this.createSnapshot(scopeId, name, data);
    }

    const updated: Snapshot = {
      ...existing,
      data,
      updatedAt: new Date().toISOString(),
    };
    
    this.snapshots.set(key, updated);
    return updated;
  }

  async deleteSnapshot(scopeId: string, name: string): Promise<boolean> {
    const key = this.getKey(scopeId, name);
    return this.snapshots.delete(key);
  }

  async listSnapshots(scopeId: string): Promise<Snapshot[]> {
    const results: Snapshot[] = [];
    for (const snapshot of this.snapshots.values()) {
      if (snapshot.scopeId === scopeId) {
        results.push(snapshot);
      }
    }
    return results;
  }

  private computeDiff(oldData: string, newData: string): string {
    const oldLines = oldData.split('\n');
    const newLines = newData.split('\n');
    const diffLines: string[] = [];

    const maxLen = Math.max(oldLines.length, newLines.length);
    for (let i = 0; i < maxLen; i++) {
      const oldLine = oldLines[i];
      const newLine = newLines[i];

      if (oldLine === newLine) {
        diffLines.push(`  ${oldLine || ''}`);
      } else {
        if (oldLine !== undefined) {
          diffLines.push(`- ${oldLine}`);
        }
        if (newLine !== undefined) {
          diffLines.push(`+ ${newLine}`);
        }
      }
    }

    return diffLines.join('\n');
  }

  async clearScope(scopeId: string): Promise<void> {
    for (const key of this.snapshots.keys()) {
      if (key.startsWith(`${scopeId}:`)) {
        this.snapshots.delete(key);
      }
    }
  }
}
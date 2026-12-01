export interface WindowSource<T> {
    items(): T[];
    describe(): void;
    reopen(): Promise<void>;
}

/** Tracks workspace contributions and the order in which their windows closed. */
export class WindowRegistry<T> {
    private readonly sources = new Map<string, {source: WindowSource<T>; render(): void}>();
    private readonly closed: string[] = [];

    register(id: string, source: WindowSource<T>, render: () => void): () => void {
        if (this.sources.has(id)) throw new Error(`Window source already registered: ${id}`);
        this.sources.set(id, {source, render});
        this.changed();
        return () => {
            this.sources.delete(id);
            this.changed();
        };
    }

    items(): T[] { return [...this.sources.values()].flatMap(entry => entry.source.items()); }
    changed(): void { for (const entry of this.sources.values()) entry.render(); }
    describe(): void { for (const entry of this.sources.values()) entry.source.describe(); }
    noteClosed(id: string): void { this.closed.push(id); }

    async reopen(): Promise<void> {
        const id = this.closed.pop();
        if (id) await this.sources.get(id)?.source.reopen();
    }
}

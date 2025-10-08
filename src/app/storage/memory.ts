import { IStorage } from "./storage"

export class MemoryStorage implements IStorage {
    cache = new Map<string, string>()

    async get(id: string): Promise<string> {
        return this.cache.get(id) ?? '' 
    }

    async put(id: string, content: string): Promise<void> {
        this.cache.set(id, content)
    }
}
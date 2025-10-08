import { IStorage } from "./storage"

export class LocalStorage implements IStorage {
    async get(id: string): Promise<string> {
       return localStorage.getItem(id) ?? ''
    }

    async put(id: string, content: string): Promise<void> {
        localStorage.setItem(id, content)
    }
}
export interface IStorage {
    get(id: string): Promise<string>
    put(id: string, content: string): Promise<void>
}
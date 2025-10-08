import { HttpClient } from "@angular/common/http"
import { inject } from "@angular/core"
import { lastValueFrom } from "rxjs"
import { IStorage } from "./storage"

export class HttpStorage implements IStorage {
    private http = inject(HttpClient)
    readonly url = 'http://example.com'

    get(id: string): Promise<string> {
       return lastValueFrom(this.http.get<string>(this.url + '/' + id))
    }

    put(id: string, content: string): Promise<void> {
        return lastValueFrom(this.http.post<void>(this.url + '/' + id, { content }))
    }
}
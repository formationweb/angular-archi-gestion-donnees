import { Analytics } from "./abstract";

export class GoogleAnalytics extends Analytics {
    override track(id: string): void {
        console.log('Google Analytics track', id)
    }
}
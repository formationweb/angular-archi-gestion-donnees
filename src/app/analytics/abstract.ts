export abstract class Analytics {
    abstract track(id: string): void;
}

export class LogAnalytics extends Analytics {
    override track(id: string): void {
        console.log('Dev Analytics track', id)
    }
}
import { inject, Injectable } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { RouterStateSnapshot, TitleStrategy } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class CustomTitleStrategy extends TitleStrategy {
    private title = inject(Title)

    override updateTitle(routerState: RouterStateSnapshot): void {
        const title = this.buildTitle(routerState)
        this.title.setTitle(`${title} - monsite.com`)
    }
}
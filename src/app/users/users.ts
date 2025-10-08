import { Component, inject, Injector, OnInit, runInInjectionContext } from "@angular/core";
import { User, UserService } from "./user.service";
import { HttpClient } from "@angular/common/http";

const toolBarConfig: any = {
    icon: 'dzdz',
    value: 'fee',
    onClick() {
        const http = inject(HttpClient)
        http.post('dz', {}).subscribe()
    }
}

@Component({
    selector: 'app-users',
    template: `
        <button (click)="openDrawer(toolBarConfig)">test</button>
        <ul>
            @for (user of users ; track user.id) {
                <li>{{ user.name }} - {{ user.email }}</li>
            } 
        </ul>
    `
})
export class Users {
    private userService = inject(UserService)
    private injector = inject(Injector)
    users: User[] = []
    toolBarConfig = toolBarConfig

    constructor() {
        this.userService.getUsers().subscribe((users) => {
            this.users = users
        })
    }

    openDrawer(toolbarItem: {
        icon?: string
        value?: string,
        onClick: (value: string) => {}
    }) {
        runInInjectionContext(this.injector, () => {
            toolbarItem.onClick('test')
        })
    }
}
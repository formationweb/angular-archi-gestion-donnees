import { Component, inject } from "@angular/core";
import { User, UserService } from "./user.service";

@Component({
    selector: 'app-users',
    template: `
        <ul>
            @for (user of users ; track user.id) {
                <li>{{ user.name }} - {{ user.email }}</li>
            } 
        </ul>
    `
})
export class Users {
    private userService = inject(UserService)
    users: User[] = []

    constructor() {
        this.userService.getUsers().subscribe((users) => {
            this.users = users
        })
    }
}
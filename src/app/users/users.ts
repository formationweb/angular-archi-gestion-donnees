import { Component, inject, Injector, OnInit, runInInjectionContext } from "@angular/core";
import { User, UserService } from "./user.service";
import { HttpClient } from "@angular/common/http";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { domainValidator } from "../validators/domain";
import { LocalStorage, STORAGE_TOKEN } from "../storage";
import { Title } from "@angular/platform-browser";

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
    imports: [ReactiveFormsModule],
    template: `
        <button (click)="openDrawer(toolBarConfig)">test</button>
        <p>Créer un utilisateur</p>
        <input type="text" [formControl]="propEmail">
        @if (propEmail.getError('domain')) {
            <p>gmail.com est interdit</p>
        }
        <ul>
            @for (user of users ; track user.id) {
                <li>{{ user.name }} - {{ user.email }}</li>
            } 
        </ul>

        <button (click)="addStorage()">Ajouter</button>
        <button (click)="changeTitle()">Changer titre</button>
    `,
    providers: [
        {
            provide: STORAGE_TOKEN,
            useClass: LocalStorage
        }
    ]
})
export class Users {
    private userService = inject(UserService)
    private injector = inject(Injector)
    private storage = inject(STORAGE_TOKEN, {
        optional: true
    })
    private title = inject(Title)
    users: User[] = []
    toolBarConfig = toolBarConfig
    propEmail = new FormControl('', [
        Validators.required,
        domainValidator
    ], [
        
    ])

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

    async addStorage() {
        await this.storage?.put('test', 'contenu')
    }

    changeTitle() {
        this.title.setTitle('Angular est super')
    }
}
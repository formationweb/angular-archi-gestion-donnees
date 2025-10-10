import { Component, DestroyRef, effect, inject, Injector, OnDestroy, OnInit, runInInjectionContext, signal } from "@angular/core";
import { User, UserService } from "./user.service";
import { HttpClient } from "@angular/common/http";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { domainValidator } from "../validators/domain";
import { LocalStorage, STORAGE_TOKEN } from "../storage";
import { Title } from "@angular/platform-browser";
import { AsyncPipe } from "@angular/common";
import { Navbar } from "../navbar/navbar";
import { interval, Subject, Subscription, takeUntil } from "rxjs";
import { RouterLink } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";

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
    imports: [ReactiveFormsModule, AsyncPipe, Navbar, RouterLink],
    template: `
        <app-navbar title="Mon App" />
        <button (click)="openDrawer(toolBarConfig)">test</button>
        <input type="text" [formControl]="propEmail">
        <button (click)="addUser()">Créer un utilisateur</button>
        @if (propEmail.getError('domain')) {
            <p>gmail.com est interdit</p>
        }
        <ul>
            @for (user of users$ | async ; track user.id) {
                <li>{{ user.name }} - {{ user.email }}</li>
            } 
        </ul>

        {{ count() }}

        <button (click)="addStorage()">Ajouter</button>
        <button (click)="changeTitle()">Changer titre</button>
        <button routerLink="/register">S'inscrire</button>
    `,
    providers: [
        {
            provide: STORAGE_TOKEN,
            useClass: LocalStorage
        }
    ]
})
export class Users implements OnDestroy {
    private userService = inject(UserService)
    private injector = inject(Injector)
    private storage = inject(STORAGE_TOKEN, {
        optional: true
    })
    private title = inject(Title)
    private destroyRef = inject(DestroyRef)
    //private destroy$ = new Subject<void>()

    toolBarConfig = toolBarConfig
    propEmail = new FormControl('', [
        Validators.required,
        domainValidator
    ], [
        
    ])

    users$ = this.userService.usersFiltered$
    count = signal(0)

    constructor() {
       this.userService.getUsers().pipe(
        takeUntilDestroyed()
       ).subscribe()
       setInterval(() => {
        // this.count.set(this.count() + 1)
        this.count.update(count => count + 1)
       }, 1000)
        effect(() => {
            console.log(this.count())
        })
    }



    // ngOnInit(): void {
    //     interval(1000).pipe(
    //         takeUntilDestroyed(this.destroyRef)
    //     ).subscribe()
    // }
    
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

    addUser() {
        this.userService.createUser({
            email: this.propEmail.value as string
        }).pipe(
            takeUntilDestroyed(this.destroyRef)
        ).subscribe()
    }

    ngOnDestroy(): void {
        // this.destroy$.next()
        // this.destroy$.complete()
    }
}
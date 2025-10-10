import { Component, computed, DestroyRef, effect, inject, Injector, OnDestroy, OnInit, runInInjectionContext, signal } from "@angular/core";
import { User, UserService } from "./user.service";
import { HttpClient } from "@angular/common/http";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { domainValidator } from "../validators/domain";
import { LocalStorage, STORAGE_TOKEN } from "../storage";
import { Title } from "@angular/platform-browser";
import { AsyncPipe } from "@angular/common";
import { Navbar } from "../navbar/navbar";
import { interval, map, Subject, Subscription, takeUntil } from "rxjs";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";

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
    imports: [ReactiveFormsModule, Navbar, RouterLink],
    template: `
        <app-navbar title="Mon App" />
        <input type="text" [formControl]="propEmail">
        <button (click)="addUser()">Créer un utilisateur</button>
        @if (propEmail.getError('domain')) {
            <p>gmail.com est interdit</p>
        }
        <ul>
            @for (user of users() ; track user.id) {
                <li>{{ user.name }} - {{ user.email }}</li>
            } 
        </ul>

        <button (click)="addStorage()">Ajouter</button>
        <button routerLink="/register">S'inscrire</button>
    `,
    providers: [
        {
            provide: STORAGE_TOKEN,
            useClass: LocalStorage
        }
    ]
})
export class Users  {
    private userService = inject(UserService)
    private storage = inject(STORAGE_TOKEN, {
        optional: true
    })
    private destroyRef = inject(DestroyRef)
   

    toolBarConfig = toolBarConfig
    propEmail = new FormControl('', [
        Validators.required,
        domainValidator
    ], [
        
    ])

    private usersRequest = toSignal(this.userService.getUsers())
    users = this.userService.usersFiltered

   
    // qpObject = computed(() => ({
    //     query: this.qp()?.get('q'),
    //     ext: this.qp()?.get('ext')
    // }))


    async addStorage() {
        await this.storage?.put('test', 'contenu')
    }

    addUser() {
        this.userService.createUser({
            email: this.propEmail.value as string
        }).pipe(
            takeUntilDestroyed(this.destroyRef)
        ).subscribe()
    }
}
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { combineLatest, delay, fromEvent } from 'rxjs';

@Component({
  selector: 'app-buttons',
  imports: [],
  template: `
    <button #test1>Test 1</button>
    <button #test2>Test 2</button>
  `
})
export class Buttons implements AfterViewInit {
   @ViewChild('test1') btn1!: ElementRef<HTMLElement>
   @ViewChild('test2') btn2!: ElementRef<HTMLElement>

   ngAfterViewInit(): void {
      combineLatest([ 
        fromEvent(this.btn1.nativeElement, 'click'),
        fromEvent(this.btn2.nativeElement, 'click')
      ])
      .pipe(
        delay(1500)
      ).
      subscribe((arrayEvents) => {
        console.log(arrayEvents)
      })
   }
}

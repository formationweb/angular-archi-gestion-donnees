import { AsyncPipe } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, ElementRef, inject, ViewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, fromEvent, map, merge, Subject, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-video',
  imports: [AsyncPipe],
  template: `
    <video #videoRef width="400px" controls>
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4">
    </video>
    <button (click)="togglePlay$.next()">
      {{ (isPlaying$ | async) ? 'Pause' : 'Play' }}
    </button>
  `,
})
export class Video implements AfterViewInit {
  private destroyRef = inject(DestroyRef)
  @ViewChild('videoRef') videoPlayer!: ElementRef<HTMLVideoElement>
  isPlaying$ = new BehaviorSubject(false)
  togglePlay$ = new Subject<void>()

  ngAfterViewInit(): void {
    const video = this.videoPlayer.nativeElement
    merge(
      fromEvent(video, 'play').pipe(map(() => true)),
      fromEvent(video, 'pause').pipe(map(() => false))
    )
    .pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((bool) => {
         this.isPlaying$.next(bool)
      })
    )
    .subscribe()

    this.togglePlay$.pipe(
      takeUntilDestroyed(this.destroyRef),
      tap(() => {
        this.isPlaying$.value ? video.pause() : video.play()
      })
    ).subscribe()
  }
}

import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, PLATFORM_ID, afterNextRender, inject, input, signal } from '@angular/core';

@Component({selector:'app-stat-counter',templateUrl: './stat-counter.component.html',styleUrl: './stat-counter.component.scss',changeDetection:ChangeDetectionStrategy.OnPush})
export class StatCounterComponent {
  readonly value=input.required<number>(); readonly label=input.required<string>(); readonly prefix=input(''); readonly suffix=input(''); readonly display=signal(0);
  private readonly host=inject(ElementRef<HTMLElement>); private readonly platformId=inject(PLATFORM_ID);
  constructor(){afterNextRender(()=>{if(!isPlatformBrowser(this.platformId))return;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce){this.display.set(this.value());return;}const io=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)return;io.disconnect();const end=this.value(),start=performance.now();const tick=(now:number)=>{this.display.set(Math.min(end,Math.round(end*((now-start)/900))));if(this.display()<end)requestAnimationFrame(tick)};requestAnimationFrame(tick)},{threshold:.5});io.observe(this.host.nativeElement);});}
}



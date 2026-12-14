import { AfterViewInit, Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';
import { mount, type ReactUiHandle } from '@bivas03/react-ui';

@Component({
  template: `
    <p class="eyebrow">THE REACT FEATURE</p><h1>Separate code.<br><span>Shared experience.</span></h1>
    <p class="intro">The card below comes from the React package. Try its counter to see a callback update Angular's state.</p>
    <div #reactContainer></div>
    <section class="host-event" aria-label="Angular host state"><span class="status-dot"></span><div><strong>Received by Angular</strong><p>Latest counter value: <output data-testid="host-count" aria-live="polite">{{ count() }}</output></p></div><span class="event-badge">TYPED CALLBACK</span></section>
    <p class="helper">Navigate away and return to see React cleanly unmount and start fresh.</p>
  `,
})
export class ReactPageComponent implements AfterViewInit, OnDestroy {
  readonly count = signal(0);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('reactContainer');
  private handle?: ReactUiHandle;
  ngAfterViewInit() {
    this.handle = mount(this.container().nativeElement, { onCountChange: count => this.count.set(count) });
  }
  ngOnDestroy() { this.handle?.unmount(); }
}

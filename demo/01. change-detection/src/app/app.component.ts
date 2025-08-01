import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss', 
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  readonly counter$ = interval(1000);
  // counter = 0;
  // readonly changeDetector = inject(ChangeDetectorRef);

  // calculateValue() {
  //   console.log('Value is calculated');
  //   return 42;
  // }

  // doNothing() {}
 
  constructor() {
    // setInterval(() => {
    //   this.counter++;
    // },1000)

    // setInterval(() => {
    //   this.changeDetector.detectChanges();
    // },200)
  }
}

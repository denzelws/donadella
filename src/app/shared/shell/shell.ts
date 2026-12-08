import { Component, input } from '@angular/core';

@Component({
  selector: 'app-shell',
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  readonly statusText = input.required<string>();
  readonly progress = input<number | null>(null);
  readonly progressLabel = input('');
  readonly showFooter = input(true);
}

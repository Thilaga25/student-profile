import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentTaskManagerComponent } from './student-task-manager/student-task-manager.component';
import { RandomNumberGeneratorComponent } from './random-number-generator/random-number-generator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, StudentTaskManagerComponent, RandomNumberGeneratorComponent],
  templateUrl: './app.main.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Training AI Angular');
}

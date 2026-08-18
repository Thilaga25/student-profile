import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Task {
  id: number;
  name: string;
  description?: string;
  dueDate: string; // ISO date string
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
}

@Component({
  selector: 'student-task-manager',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-task-manager.component.html',
  styleUrls: ['./student-task-manager.component.css']
})
export class StudentTaskManagerComponent {
  // Using Angular signals for simple reactive state (Angular v16+)
  tasks = signal<Task[]>([
    { id: 1, name: 'Math homework', description: 'Problems 1-10', dueDate: '2026-08-20', priority: 'Medium', completed: false },
    { id: 2, name: 'Physics lab report', description: 'Lab 3', dueDate: '2026-08-22', priority: 'High', completed: true },
    { id: 3, name: 'History reading', description: '', dueDate: '2026-08-25', priority: 'Low', completed: false }
  ]);

  // Reactive form group
  taskForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Initialize the reactive form with validators
    this.taskForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      dueDate: ['', Validators.required],
      priority: ['Medium']
    });
  }

  // Computed getters for the dashboard stats
  get totalTasks(): number {
    return this.tasks().length;
  }

  get completedTasks(): number {
    return this.tasks().filter(t => t.completed).length;
  }

  get pendingTasks(): number {
    return this.totalTasks - this.completedTasks;
  }

  // Add task using form values and validation
  addTask() {
    if (this.taskForm.invalid) {
      // Mark all controls as touched so validation messages appear
      this.taskForm.markAllAsTouched();
      return;
    }

    const current = this.tasks();
    const nextId = current.length ? Math.max(...current.map(t => t.id)) + 1 : 1;

    const value = this.taskForm.value;
    const newTask: Task = {
      id: nextId,
      name: value.name,
      description: value.description || '',
      dueDate: value.dueDate,
      priority: value.priority || 'Medium',
      completed: false
    };

    this.tasks.set([...current, newTask]);

    // Reset the form but keep priority default
    this.taskForm.reset({ priority: 'Medium' });
  }

  toggleCompleted(task: Task) {
    const updated = this.tasks().map(t => t.id === task.id ? { ...t, completed: !t.completed } : t);
    this.tasks.set(updated);
  }

  removeTask(task: Task) {
    this.tasks.set(this.tasks().filter(t => t.id !== task.id));
  }

  // Helper for template to access form controls easily
  get f() {
    return this.taskForm.controls;
  }
}

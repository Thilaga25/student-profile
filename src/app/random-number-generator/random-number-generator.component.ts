import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

function rangeValidator(control: AbstractControl): ValidationErrors | null {
  const low = Number(control.get('lowerLimit')?.value);
  const high = Number(control.get('upperLimit')?.value);
  if (!isFinite(low) || !isFinite(high)) return null;
  return low <= high ? null : { range: true };
}

@Component({
  selector: 'random-number-generator',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './random-number-generator.component.html',
  styleUrls: ['./random-number-generator.component.css']
})
export class RandomNumberGeneratorComponent {
  form = this.fb.group({
    lowerLimit: [1, [Validators.required]],
    upperLimit: [100, [Validators.required]],
  }, { validators: rangeValidator });

  generated = signal<number | null>(null);

  constructor(private fb: FormBuilder) {}

  get f() {
    return this.form.controls;
  }

  generate() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const low = Math.ceil(Number(this.f.lowerLimit.value));
    const high = Math.floor(Number(this.f.upperLimit.value));
    // inclusive random integer
    const value = Math.floor(Math.random() * (high - low + 1)) + low;
    this.generated.set(value);
  }

  clear() {
    this.form.reset({ lowerLimit: 1, upperLimit: 100 });
    this.generated.set(null);
  }
}

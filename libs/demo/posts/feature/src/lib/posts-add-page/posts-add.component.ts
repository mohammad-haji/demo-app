import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'lib-posts-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconButton,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './posts-add.component.html',
  styleUrls: ['./posts-add.component.scss']
})
export class PostsAddFormComponent {
  form = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    content: new FormControl('', [Validators.required, Validators.minLength(10)]),
    author: new FormControl('', [Validators.required]),
    createdAt: new FormControl('', [Validators.required])
  });
  private router = inject(Router)
  private activatedRoute = inject(ActivatedRoute);

  get title() { return this.form.get('title') as FormControl; }
  get content() { return this.form.get('content') as FormControl; }
  get author() { return this.form.get('author') as FormControl; }
  get createdAt() { return this.form.get('createdAt') as FormControl; }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('✅ Post submitted:', this.form.value);
    alert('Post created successfully!');
    this.onBackClick()
  }

  reset() {
    this.form.reset();
  }

  onBackClick(){
    this.router.navigate(['../'], {relativeTo: this.activatedRoute})
  }
}

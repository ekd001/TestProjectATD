import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardEdit } from '../../../general/card-edit/card-edit';
import { CommonModule } from '@angular/common';
import { AppTaskService, Task } from '../../../services/app-task.service';

@Component({
  selector: 'app-task-edit',
  imports: [ ReactiveFormsModule, CommonModule],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css'
})
export class TaskEdit extends CardEdit implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Input() taskId?: number;

  taskForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private taskService: AppTaskService // Injection du service
  ) {
    super();
  }

  ngOnInit(): void {
    this.cardTitle = 'Ajouter une tâche';
    this.initForms();

    if (this.type === 'update' && this.taskId) {
      this.cardTitle = 'Modifier la tâche';
      this.loadTaskForUpdate();
    }
  }

  initForms() {
    this.taskForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: [''],
    });
  }

  loadTaskForUpdate(): void {
    if (this.taskId) {
      this.taskService.getById(this.taskId).subscribe({
        next: (response) => {
          const task = response.data;
          this.taskForm.patchValue({
            title: task.title,
            description: task.description
          });
        },
        error: (error) => {
          console.error('Error loading task:', error);
        }
      });
    }
  }

  onSubmitForm() {
    if (this.taskForm.invalid) {
      console.log('La tâche est invalide');
      return;
    }

    const formValue = this.taskForm.value;
    const taskData: Task = {
      title: formValue.title,
      description: formValue.description,
      createdAt: new Date(),
    };

    if (this.type === 'new') {
      this.taskService.create(taskData).subscribe({
        next: (response) => {
          console.log('Nouvelle tâche créée:', response);
          this.closeForm();
        },
        error: (error) => {
          console.error('Error creating task:', error);
        }
      });
    }
    if (this.type === 'update' && this.taskId) {
      this.taskService.update(this.taskId, taskData).subscribe({
        next: (response) => {
          console.log('Tâche modifiée:', response);
          this.closeForm();
        },
        error: (error) => {
          console.error('Error updating task:', error);
        }
      });
    }
  }

  closeForm(): void {
    this.close.emit();
    this.isOpen = false;
  }
}

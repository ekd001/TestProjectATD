import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskEdit } from '../task-edit/task-edit';
import { AppTaskService, Task } from '../../../services/app-task.service';

@Component({
  selector: 'app-task-item',
  imports: [CommonModule, TaskEdit],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css'
})
export class TaskItem {
  @Input() task!: Task;
  @Output() taskUpdated = new EventEmitter<void>();
  @Output() taskDeleted = new EventEmitter<void>();

  showTaskEdit = false;

  constructor(private taskService: AppTaskService) {}

  // Basculer le statut de complétion
  toggleCompletion(): void {
    if (this.task.id !== undefined) {
      const updatedTask = {
        ...this.task,
        completed: !this.task.completed,
        updatedAt: new Date()
      };

      this.taskService.update(this.task.id, updatedTask).subscribe({
        next: () => {
          this.taskUpdated.emit();
        },
        error: (error) => {
          console.error('Error updating task status:', error);
        }
      });
    }
  }

  // Ouvrir le modal d'édition
  openEditModal(): void {
    this.showTaskEdit = true;
  }

  // Fermer le modal d'édition
  closeEditModal(): void {
    this.showTaskEdit = false;
    this.taskUpdated.emit();
  }

  // Supprimer la tâche
  deleteTask(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?') && this.task.id !== undefined) {
      this.taskService.delete(this.task.id).subscribe({
        next: () => {
          this.taskDeleted.emit();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
        }
      });
    }
  }

  // Formater la date
  formatDate(date: Date | string | undefined): string {
    if (!date) return '';

    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { TaskEdit } from '../task-edit/task-edit';
import { AppTaskService, Task } from '../../../services/app-task.service';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-page',
  imports: [CommonModule, ReactiveFormsModule, TaskEdit, TaskItem],
  templateUrl: './task-page.html',
  styleUrl: './task-page.css'
})
export class TaskPage implements OnInit, OnDestroy {
  private dataSubscription!: Subscription;
  private searchSubscription!: Subscription;


  constructor(
    private router: Router,
    private taskService: AppTaskService // Injection du service
  ) {}

  type: any;
  searchControl = new FormControl('');
  statusFilterControl = new FormControl('all');
  showTaskEdit = false;

  tasks: Task[] = [];
  filteredTasks: Task[] = [];

  ngOnInit(): void {
    this.filteredTasks = [];
    this.loadTasks();

    // S'abonner aux changements de données
    this.dataSubscription = this.taskService.dataChanged$.subscribe(() => {
      this.loadTasks();
    });

    // Filtrage dynamique au fur et à mesure de la saisie
     this.searchSubscription = this.searchControl.valueChanges
      .pipe(debounceTime(200))
      .subscribe(searchText => {
        this.applyFilters();
      });
  }

  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  loadTasks(): void {
    this.taskService.getAll().subscribe({
      next: (response) => {
        this.tasks = response.data;
        this.filteredTasks = this.tasks;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
      }
    });
  }

  onAddTask(): void {
    this.showTaskEdit = true;
  }

  onCloseEditModal(): void {
    this.showTaskEdit = false;
    this.loadTasks();
  }

  onTaskUpdated(): void {
    this.loadTasks();
  }

  onTaskDeleted(): void {
    this.loadTasks();
  }

  // Méthode appelée quand on change le filtre de statut
  onStatusFilterChange(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    const searchText = this.searchControl.value;
    const statusFilter = this.statusFilterControl.value;

    // Si on a du texte de recherche, on utilise seulement la recherche
    if (searchText && searchText.trim() !== '') {
      const lowerText = searchText.toLowerCase();
      this.filteredTasks = this.tasks.filter(t =>
        t.title.toLowerCase().includes(lowerText) ||
        (t.description && t.description.toLowerCase().includes(lowerText))
      );
    }
    // Sinon, on utilise le filtre de statut
    else if (statusFilter && statusFilter !== 'all') {
      this.filteredTasks = this.tasks.filter(t => {
        if (statusFilter === 'completed') {
          return t.completed === true;
        } else if (statusFilter === 'pending') {
          return t.completed === false || t.completed === undefined;
        }
        return true;
      });
    }
    // Sinon, on affiche toutes les tâches
    else {
      this.filteredTasks = this.tasks;
    }
  }


  private filterTasks(searchText: string | null): Task[] {
    if (!searchText) return this.tasks;
    const lowerText = searchText.toLowerCase();
    return this.tasks.filter(t =>
      t.title.toLowerCase().includes(lowerText) ||
      t.description.toLowerCase().includes(lowerText)
    );
  }
}

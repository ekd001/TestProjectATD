import { Injectable } from '@angular/core';
import { BaseService } from './base/base-service';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from './base/base-service';
import { Observable, map } from 'rxjs';

export interface Task {
  id?: number;
  title: string;
  description: string;
  completed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AppTaskService extends BaseService<Task> {
  override url = 'tasks';

  constructor(override http: HttpClient) {
    super(http);
    // Initialisation des données mockées
    this.initializeMockData([
      { id: 1, title: 'Acheter du lait', description: 'Aller au supermarché', completed: false },
      { id: 2, title: 'Réunion projet', description: 'Préparer la présentation', completed: false },
      { id: 3, title: 'Appeler le médecin', description: 'Prendre rendez-vous', completed: true }
    ]);
  }

  // Méthodes spécifiques aux tâches qui héritent automatiquement du fallback
  getCompletedTasks(): Observable<ApiResponse<Task[]>> {
    return this.getAll().pipe(
      map(response => ({
        ...response,
        data: response.data.filter(task => task.completed)
      }))
    );
  }

  getPendingTasks(): Observable<ApiResponse<Task[]>> {
    return this.getAll().pipe(
      map(response => ({
        ...response,
        data: response.data.filter(task => !task.completed)
      }))
    );
  }


}

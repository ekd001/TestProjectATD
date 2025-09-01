import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environments';
import { Observable, of, throwError, BehaviorSubject } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

@Injectable({
  providedIn: 'root'
})
export class BaseService<T> {
  protected url: string = '';
  protected backendUrl = environment.backendUrl;
  protected mockData: T[] = [];
  protected useMock: boolean = false;
  private dataChangedSubject = new BehaviorSubject<void>(undefined);
  public dataChanged$ = this.dataChangedSubject.asObservable();

  constructor(protected http: HttpClient) {}

  /**
   * Notifie tous les abonnés que les données ont changé
   */
  protected notifyDataChanged(): void {
    this.dataChangedSubject.next();
  }

  /**
   * Sauvegarde les données mockées dans le localStorage
   */
  protected saveMockDataToStorage(): void {
    try {
      const storageKey = `mock_data_${this.url}`;
      localStorage.setItem(storageKey, JSON.stringify(this.mockData));
      console.log('Données mockées sauvegardées dans le localStorage');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des données mockées:', error);
    }
  }

  /**
   * Charge les données mockées depuis le localStorage
   */
  protected loadMockDataFromStorage(): void {
    try {
      const storageKey = `mock_data_${this.url}`;
      const storedData = localStorage.getItem(storageKey);

      if (storedData) {
        this.mockData = JSON.parse(storedData);
        console.log('Données mockées chargées depuis le localStorage');
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données mockées:', error);
    }
  }

  /**
   * Mécanisme de fallback: essaie l'API d'abord, puis les mocks en cas d'échec
   */
  protected withFallback<R>(
    apiCall: Observable<R>,
    mockCall: () => R
  ): Observable<R> {
    if (this.useMock) {
      return of(mockCall());
    }

    return apiCall.pipe(
      catchError(error => {
        this.useMock = true;
        // Charge les données depuis le storage si on bascule en mode mock
        this.loadMockDataFromStorage();
        return of(mockCall());
      })
    );
  }

  /**
   * CRUD Methods with fallback mechanism and notification
   */

  // CREATE
  create(item: T, endpoint: string = this.url): Observable<ApiResponse<T>> {
    const apiCall = this.http.post<ApiResponse<T>>(`${this.backendUrl}/${endpoint}/`, item);
    const mockCall = () => {
      const newItem = { ...item, id: this.generateId() } as any;
      this.mockData.push(newItem);
      this.saveMockDataToStorage(); // Sauvegarde après modification
      this.notifyDataChanged();
      return { data: newItem, status: 201, message: 'Created successfully using mock data' };
    };

    return this.withFallback(apiCall, mockCall);
  }

  // READ (all)
  getAll(endpoint: string = this.url): Observable<ApiResponse<T[]>> {
    const apiCall = this.http.get<ApiResponse<T[]>>(`${this.backendUrl}/${endpoint}/`);
    const mockCall = () => {
      // Charge les données depuis le storage à chaque lecture
      this.loadMockDataFromStorage();
      return {
        data: [...this.mockData],
        status: 200,
        message: 'Data retrieved from mock'
      };
    };

    return this.withFallback(apiCall, mockCall);
  }

  // READ (single) - Méthode getById ajoutée
  getById(id: number | string, endpoint: string = this.url): Observable<ApiResponse<T>> {
    const apiCall = this.http.get<ApiResponse<T>>(`${this.backendUrl}/${endpoint}/${id}/`);
    const mockCall = () => {
      // Charge les données depuis le storage
      this.loadMockDataFromStorage();

      const item = this.mockData.find((i: any) => i.id === id || i._id === id);
      if (!item) {
        throw new Error('Item not found in mock data');
      }
      return {
        data: item,
        status: 200,
        message: 'Data retrieved from mock'
      };
    };

    return this.withFallback(apiCall, mockCall).pipe(
      catchError(error => {
        if (error.message.includes('not found')) {
          return throwError(() => new Error(`Item with id ${id} not found`));
        }
        return throwError(() => error);
      })
    );
  }

  // UPDATE
  update(id: number | string, item: Partial<T>, endpoint: string = this.url): Observable<ApiResponse<T>> {
    const apiCall = this.http.put<ApiResponse<T>>(`${this.backendUrl}/${endpoint}/${id}/`, item);
    const mockCall = () => {
      const index = this.mockData.findIndex((i: any) => i.id === id || i._id === id);
      if (index === -1) {
        throw new Error('Item not found in mock data');
      }
      this.mockData[index] = { ...this.mockData[index], ...item };
      this.saveMockDataToStorage(); // Sauvegarde après modification
      this.notifyDataChanged();
      return { data: this.mockData[index], status: 200, message: 'Updated successfully using mock data' };
    };

    return this.withFallback(apiCall, mockCall);
  }

  // DELETE
  delete(id: number | string, endpoint: string = this.url): Observable<ApiResponse<void>> {
    const apiCall = this.http.delete<ApiResponse<void>>(`${this.backendUrl}/${endpoint}/${id}/`);
    const mockCall = () => {
      const index = this.mockData.findIndex((i: any) => i.id === id || i._id === id);
      if (index === -1) {
        throw new Error('Item not found in mock data');
      }
      this.mockData.splice(index, 1);
      this.saveMockDataToStorage(); // Sauvegarde après modification
      this.notifyDataChanged();
      return { data: undefined, status: 200, message: 'Deleted successfully using mock data' };
    };

    return this.withFallback(apiCall, mockCall);
  }

  /**
   * Génère un ID unique pour les données mockées
   */
  protected generateId(): number {
    return this.mockData.length > 0
      ? Math.max(...this.mockData.map((item: any) => item.id || item._id || 0)) + 1
      : 1;
  }

  /**
   * Initialise les données mockées (optionnel)
   */
  initializeMockData(data: T[]): void {
    this.mockData = data;
    this.saveMockDataToStorage(); // Sauvegarde après initialisation
    this.notifyDataChanged();
  }

  /**
   * Exporte les données mockées en format JSON (téléchargement)
   */
  exportMockData(filename: string = 'data.json'): void {
    const dataStr = JSON.stringify(this.mockData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = filename;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }

  /**
   * Importe des données mockées depuis un fichier JSON
   */
  importMockData(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        try {
          const content = e.target.result;
          this.mockData = JSON.parse(content);
          this.saveMockDataToStorage();
          this.notifyDataChanged();
          resolve();
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = (error) => reject(error);
      reader.readAsText(file);
    });
  }

  /**
   * Réinitialise le flag useMock (pour retenter les appels API)
   */
  resetToApi(): void {
    this.useMock = false;
  }

  /**
   * Vérifie si on utilise actuellement les données mockées
   */
  isUsingMock(): boolean {
    return this.useMock;
  }
}

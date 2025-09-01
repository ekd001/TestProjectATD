import { TestBed } from '@angular/core/testing';

import { AppTaskService } from './app-task.service';

describe('TaskService', () => {
  let service: AppTaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppTaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

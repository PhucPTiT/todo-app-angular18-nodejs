import { Injectable } from '@angular/core';
import { Observable, forkJoin } from 'rxjs';
import { TODO } from '../api-endpoints';
import { ApiService } from '../api.service';
import { ITask, ITaskResponse } from '../../model/task/type';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  constructor(private apiService: ApiService) {}

  getAllTaskList(params?: any): Observable<ITaskResponse> {
    return this.apiService.get<ITaskResponse>(TODO, params);
  }

  getTaskById(id: number): Observable<ITask> {
    return this.apiService.get<ITask>(`${TODO}/${id}`);
  }

  updateTaskById(id: number, body: Partial<ITask>): Observable<ITask> {
    return this.apiService.put<ITask>(`${TODO}/${id}`, body);
  }

  deleteTaskById(id: number): Observable<void> {
    return this.apiService.delete<void>(`${TODO}/${id}`);
  }

  addNewTask(body: Partial<ITask>): Observable<ITask> {
    return this.apiService.post<ITask>(TODO, body);
  }

  addMultipleTasks(tasks: Partial<ITask>[]): Observable<ITask[]> {
    const requests = tasks.map((task) => this.addNewTask(task));
    return forkJoin(requests);
  }
}

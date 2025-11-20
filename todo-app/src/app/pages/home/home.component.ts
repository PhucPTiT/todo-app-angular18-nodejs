import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { TaskService } from '../../service/task/task.service';
import { ITask, ITaskResponse } from '../../model/task/type';
import { TaskItemComponent } from '../../components/home/task-item/task-item.component';
import { TaskFormComponent } from '../../components/home/task-form/task-form.component';
import {
  GroupBtnFilterComponent,
  FilterType,
} from '../../components/home/group-btn-filter/group-btn-filter.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    TaskItemComponent,
    TaskFormComponent,
    GroupBtnFilterComponent,
    NzModalModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  tasks: ITask[] = [];
  filteredTasks: ITask[] = [];
  isVisible = false;
  selectedTask: ITask | null = null;

  taskService = inject(TaskService);
  modalService = inject(NzModalService);
  router = inject(Router);

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getAllTaskList().subscribe({
      next: (data: ITaskResponse) => {
        this.tasks = data.todos;
        this.filteredTasks = [...this.tasks];
      },
      error: (err) => {
        console.error('Error loading tasks:', err);
      },
    });
  }

  onFilterChange(filter: FilterType): void {
    switch (filter) {
      case 'all':
        this.filteredTasks = [...this.tasks];
        break;
      case 'completed':
        this.filteredTasks = this.tasks.filter((task) => task.completed);
        break;
      case 'incomplete':
        this.filteredTasks = this.tasks.filter((task) => !task.completed);
        break;
    }
  }

  onAddTask() {
    this.router.navigate(['/add-tasks']);
  }

  onDeleteTask(id: number) {
    this.modalService.confirm({
      nzTitle: 'Xác nhận xóa',
      nzContent: 'Bạn có chắc chắn muốn xóa task này không?',
      nzOkText: 'Xóa',
      nzCancelText: 'Hủy',
      nzOnOk: () => {
        this.taskService.deleteTaskById(id).subscribe({
          next: () => {
            this.loadTasks();
          },
          error: (err: any) => {
            console.error('Error deleting task:', err);
          },
        });
      },
    });
  }

  onEditTask(task: ITask) {
    console.log(task);
    this.selectedTask = task;
    this.isVisible = true;
  }

  handleOk(): void {
    this.isVisible = false;
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  onSaveTask(updatedData: Partial<ITask>): void {
    if (this.selectedTask) {
      this.taskService
        .updateTaskById(this.selectedTask.id, updatedData)
        .subscribe({
          next: () => {
            this.isVisible = false;
            this.loadTasks();
          },
          error: (err) => {
            console.error('Error updating task:', err);
          },
        });
    }
  }

  onCancelTask(): void {
    this.isVisible = false;
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { TaskService } from '../../service/task/task.service';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormArray,
} from '@angular/forms';

@Component({
  selector: 'app-add-tasks',
  standalone: true,
  imports: [CommonModule, NzButtonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './add-tasks.component.html',
  styleUrl: './add-tasks.component.scss',
})
export class AddTasksComponent {
  taskService = inject(TaskService);
  router = inject(Router);
  private fb = inject(FormBuilder);

  listTaskForm = this.fb.group({
    listTasks: this.fb.array([
      this.fb.group({
        todo: ['', Validators.required],
        completed: [false],
      }),
    ]),
  });

  cancel() {
    this.router.navigate(['/home']);
  }

  getListTasks(): FormArray {
    return this.listTaskForm.get('listTasks') as FormArray;
  }

  addTask() {
    this.getListTasks().push(
      this.fb.group({
        todo: ['', Validators.required],
        completed: [false],
      })
    );
  }

  removeTask(index: number) {
    if (this.getListTasks().length > 1) {
      this.getListTasks().removeAt(index);
    }
  }

  submit() {
    if (this.listTaskForm.valid) {
      const tasks = this.getListTasks().value.map((task: any) => ({
        ...task,
        userId: 1,
      }));
      this.taskService.addMultipleTasks(tasks).subscribe({
        next: () => {
          console.log('Tasks added');
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Error adding tasks', err);
        },
      });
    }
  }
}

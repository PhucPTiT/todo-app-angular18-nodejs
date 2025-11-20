import {
  Component,
  inject,
  Input,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { ITask } from '../../../model/task/type';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzCheckboxModule,
    NzButtonModule,
    NzToolTipModule,
  ],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent implements OnChanges {
  @Input() task: ITask | Partial<ITask> | null = null;
  @Output() save = new EventEmitter<Partial<ITask>>();
  @Output() cancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);

  taskForm = this.fb.group({
    id: [0],
    todo: ['', [Validators.required, Validators.minLength(3)]],
    completed: [false],
    userId: [0],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['task'] && this.task) {
      this.taskForm.patchValue({
        id: this.task.id,
        todo: this.task.todo,
        completed: this.task.completed,
        userId: this.task.userId,
      });
    }
  }

  onSave(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      this.save.emit({
        todo: formValue.todo || '',
        completed: formValue.completed || false,
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}

import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzRadioModule } from 'ng-zorro-antd/radio';

export type FilterType = 'all' | 'completed' | 'incomplete';

@Component({
  selector: 'app-group-btn-filter',
  standalone: true,
  imports: [CommonModule, FormsModule, NzRadioModule],
  templateUrl: './group-btn-filter.component.html',
  styleUrl: './group-btn-filter.component.scss',
})
export class GroupBtnFilterComponent {
  @Output() filterChange = new EventEmitter<FilterType>();

  selectedFilter: FilterType = 'all';

  onFilterChange(filter: string): void {
    this.selectedFilter = filter as FilterType;
    this.filterChange.emit(this.selectedFilter);
  }
}

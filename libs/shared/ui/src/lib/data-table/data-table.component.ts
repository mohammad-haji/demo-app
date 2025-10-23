import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';

@Component({
  selector: 'lib-data-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatSortModule],
  templateUrl: './data-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class DataTableComponent {
  @Input() data: any[] = [];
  @Input() displayedColumns: string[] = [];
  @Input() pageIndex = 0;
  @Input() pageSize = 10;
  @Input() length = 0;
  @Input() sortField = '';
  @Input() sortDirection: 'asc' | 'desc' | '' = '';
  @Output() rowSelected = new EventEmitter<any>();
  @Output() tableChanged = new EventEmitter<{ pageIndex: number; pageSize: number; sortField: string; sortDirection: 'asc' | 'desc' | '' }>();
  onPage(event: PageEvent) {
    this.tableChanged.emit({ pageIndex: event.pageIndex, pageSize: event.pageSize, sortField: this.sortField, sortDirection: this.sortDirection });
  }
  onSort(event: Sort) {
    this.tableChanged.emit({ pageIndex: this.pageIndex, pageSize: this.pageSize, sortField: event.active, sortDirection: event.direction as 'asc' | 'desc' | '' });
  }
  selectRow(row: any) {
    this.rowSelected.emit(row);
  }
}


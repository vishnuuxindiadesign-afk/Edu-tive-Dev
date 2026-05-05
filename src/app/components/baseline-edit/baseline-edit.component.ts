import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ComboboxComponent } from '../combobox/combobox.component';

type Tab = 'New' | 'Existing' | 'All';

interface Student {
  id: number;
  name: string;
  type: 'New' | 'Existing';
  baselineMark: string | null;
}

@Component({
  selector: 'app-baseline-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ComboboxComponent],
  templateUrl: './baseline-edit.component.html',
  styleUrls: ['./baseline-edit.component.scss']
})
export class BaselineEditComponent implements OnInit {
  constructor(private router: Router) {}

  selectedSegment = 'Middle';
  selectedClass = 'VII';
  selectedSection = 'Kaveri';
  selectedSubject = 'English';

  segments = ['All', 'Middle', 'Primary', 'Secondary'];
  classes = ['All', 'VI', 'VII', 'VIII', 'IX', 'X'];
  sections = ['All', 'Kaveri', 'Vaikai', 'Krishna', 'Godhavari', 'Mahanadi', 'Ganga', 'Yamuna'];
  subjects = ['All', 'English', 'Mathematics', 'Science', 'Social', 'Tamil'];

  activeTab: Tab = 'All';
  tabs: Tab[] = ['New', 'Existing', 'All'];

  allStudents: Student[] = [
    { id: 1,  name: 'Divya Nair',       type: 'New',      baselineMark: null },
    { id: 2,  name: 'Anjali K',         type: 'New',      baselineMark: null },
    { id: 3,  name: 'Nayana Krishnan',  type: 'New',      baselineMark: null },
    { id: 4,  name: 'Rohan Sharma',     type: 'New',      baselineMark: null },
    { id: 5,  name: 'Priya Venkatesh',  type: 'New',      baselineMark: null },
    { id: 6,  name: 'Lakshmi Iyer',     type: 'New',      baselineMark: null },
    { id: 7,  name: 'Arun Kumar S',     type: 'New',      baselineMark: null },
    { id: 8,  name: 'Karthik S',        type: 'New',      baselineMark: null },
    { id: 9,  name: 'Deepa Menon',      type: 'New',      baselineMark: null },
    { id: 10, name: 'Harish Kalyan K',  type: 'Existing', baselineMark: '72' },
    { id: 11, name: 'Gunalan J',        type: 'Existing', baselineMark: '85' },
    { id: 12, name: 'Iniyan R',         type: 'Existing', baselineMark: '60' },
    { id: 13, name: 'Meena S',          type: 'Existing', baselineMark: '91' },
    { id: 14, name: 'Suresh P',         type: 'New',      baselineMark: null },
    { id: 15, name: 'Kavitha M',        type: 'Existing', baselineMark: '77' },
    { id: 16, name: 'Ravi T',           type: 'New',      baselineMark: null },
    { id: 17, name: 'Anitha B',         type: 'Existing', baselineMark: '83' },
    { id: 18, name: 'Vikram S',         type: 'New',      baselineMark: null },
    { id: 19, name: 'Pooja R',          type: 'Existing', baselineMark: '68' },
    { id: 20, name: 'Dinesh K',         type: 'New',      baselineMark: null },
    { id: 21, name: 'Saranya V',        type: 'Existing', baselineMark: '74' },
    { id: 22, name: 'Muthukumar R',     type: 'New',      baselineMark: null },
    { id: 23, name: 'Lavanya S',        type: 'Existing', baselineMark: '89' },
    { id: 24, name: 'Balaji P',         type: 'New',      baselineMark: null },
    { id: 25, name: 'Nithya K',         type: 'Existing', baselineMark: '55' },
    { id: 26, name: 'Rajesh M',         type: 'New',      baselineMark: null },
    { id: 27, name: 'Selvi T',          type: 'Existing', baselineMark: '92' },
    { id: 28, name: 'Ganesh B',         type: 'New',      baselineMark: null },
    { id: 29, name: 'Padma V',          type: 'Existing', baselineMark: '66' },
    { id: 30, name: 'Arjun N',          type: 'New',      baselineMark: null },
  ];

  pageSize = 10;
  currentPage = 1;
  filteredStudents: Student[] = [];
  pagedStudents: Student[] = [];
  totalPages = 1;

  ngOnInit(): void {
    this.applyTab();
  }

  setTab(tab: Tab): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.applyTab();
  }

  applyTab(): void {
    switch (this.activeTab) {
      case 'New':
        this.filteredStudents = this.allStudents.filter(s => s.type === 'New');
        break;
      case 'Existing':
        this.filteredStudents = this.allStudents.filter(s => s.type === 'Existing');
        break;
      default:
        this.filteredStudents = [...this.allStudents];
    }
    this.totalPages = Math.max(1, Math.ceil(this.filteredStudents.length / this.pageSize));
    this.updatePagedStudents();
  }

  updatePagedStudents(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedStudents = this.filteredStudents.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedStudents();
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
  get showingFrom(): number { return (this.currentPage - 1) * this.pageSize + 1; }
  get showingTo(): number { return Math.min(this.currentPage * this.pageSize, this.filteredStudents.length); }

  onSave(): void {
    const filled = this.allStudents.filter(s => s.baselineMark !== null && s.baselineMark !== '');
    console.log('Saving marks for', filled.length, 'students:', filled);
    this.router.navigate(['/']);
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  onFilterChange(): void {}
}

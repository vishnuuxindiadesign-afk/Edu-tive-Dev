import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ComboboxComponent } from '../combobox/combobox.component';

interface TableRow {
  segment: string;
  classLevel: string;
  section: string;
  subject: string;
  students: number;
}

@Component({
  selector: 'app-baseline-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, ComboboxComponent],
  templateUrl: './baseline-tracker.component.html',
  styleUrls: ['./baseline-tracker.component.scss']
})
export class BaselineTrackerComponent implements OnInit {
  constructor(private router: Router) {}

  activeYear = '2026';
  years = ['2025', '2026'];

  selectedSegment = 'All';
  selectedStream = 'All';
  selectedClass = 'All';
  selectedSection = 'All';
  searchQuery = '';

  segments = ['All', 'Middle', 'Primary', 'Secondary'];
  streams = ['All', 'Science', 'Commerce', 'Arts'];
  classes = ['All', 'VI', 'VII', 'VIII', 'IX', 'X'];
  sections = ['All', 'Kaveri', 'Vaikai', 'Krishna', 'Godhavari', 'Mahanadi', 'Ganga', 'Yamuna'];

  allData: TableRow[] = [
    { segment: 'Middle', classLevel: 'VII', section: 'Kaveri',    subject: 'English',     students: 30 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Vaikai',    subject: 'Mathematics', students: 40 },
    { segment: 'Middle', classLevel: 'VII', section: 'Krishna',   subject: 'Mathematics', students: 44 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Kaveri',    subject: 'English',     students: 28 },
    { segment: 'Middle', classLevel: 'VII', section: 'Godhavari', subject: 'Mathematics', students: 33 },
    { segment: 'Middle', classLevel: 'VII', section: 'Mahanadi',  subject: 'English',     students: 33 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Ganga',     subject: 'Mathematics', students: 44 },
    { segment: 'Middle', classLevel: 'VII', section: 'Yamuna',    subject: 'English',     students: 33 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Krishna',   subject: 'English',     students: 44 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Vaikai',    subject: 'Science',     students: 38 },
    { segment: 'Middle', classLevel: 'VII', section: 'Ganga',     subject: 'Science',     students: 41 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Mahanadi',  subject: 'English',     students: 29 },
    { segment: 'Middle', classLevel: 'VII', section: 'Yamuna',    subject: 'Mathematics', students: 35 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Godhavari', subject: 'Science',     students: 32 },
    { segment: 'Middle', classLevel: 'VII', section: 'Kaveri',    subject: 'Mathematics', students: 36 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Krishna',   subject: 'English',     students: 27 },
    { segment: 'Middle', classLevel: 'VII', section: 'Vaikai',    subject: 'English',     students: 43 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Ganga',     subject: 'Mathematics', students: 31 },
    { segment: 'Middle', classLevel: 'VII', section: 'Mahanadi',  subject: 'Science',     students: 39 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Kaveri',    subject: 'Mathematics', students: 26 },
    { segment: 'Middle', classLevel: 'VII', section: 'Godhavari', subject: 'English',     students: 42 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Yamuna',    subject: 'Science',     students: 34 },
    { segment: 'Middle', classLevel: 'VII', section: 'Krishna',   subject: 'English',     students: 37 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Vaikai',    subject: 'Mathematics', students: 45 },
    { segment: 'Middle', classLevel: 'VII', section: 'Kaveri',    subject: 'Science',     students: 28 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Mahanadi',  subject: 'Science',     students: 40 },
    { segment: 'Middle', classLevel: 'VII', section: 'Ganga',     subject: 'Mathematics', students: 33 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Godhavari', subject: 'English',     students: 38 },
    { segment: 'Middle', classLevel: 'VII', section: 'Yamuna',    subject: 'Science',     students: 44 },
    { segment: 'Middle', classLevel: 'VI',  section: 'Krishna',   subject: 'Science',     students: 30 },
  ];

  pageSize = 10;
  currentPage = 1;
  filteredData: TableRow[] = [];
  pagedData: TableRow[] = [];
  totalPages = 1;
  hasApplied = false;

  ngOnInit(): void {}

  setYear(year: string): void {
    this.activeYear = year;
  }

  applyFilters(): void {
    this.hasApplied = true;
    this.filteredData = this.allData.filter(row => {
      const matchSegment = this.selectedSegment === 'All' || row.segment === this.selectedSegment;
      const matchStream = this.selectedStream === 'All';
      const matchClass = this.selectedClass === 'All' || row.classLevel === this.selectedClass;
      const matchSection = this.selectedSection === 'All' || row.section === this.selectedSection;
      const matchSearch = !this.searchQuery ||
        row.segment.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        row.classLevel.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        row.section.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        row.subject.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchSegment && matchStream && matchClass && matchSection && matchSearch;
    });
    this.totalPages = Math.ceil(this.filteredData.length / this.pageSize);
    this.currentPage = 1;
    this.updatePagedData();
  }

  updatePagedData(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedData = this.filteredData.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedData();
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get showingFrom(): number { return (this.currentPage - 1) * this.pageSize + 1; }
  get showingTo(): number { return Math.min(this.currentPage * this.pageSize, this.filteredData.length); }

  goToMarkEntry(): void {
    this.router.navigate(['/mark-entry']);
  }

  goToView(): void {
    this.router.navigate(['/view']);
  }

  goToEdit(): void {
    this.router.navigate(['/edit']);
  }
}

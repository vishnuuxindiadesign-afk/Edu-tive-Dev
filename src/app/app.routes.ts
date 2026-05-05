import { Routes } from '@angular/router';
import { BaselineTrackerComponent } from './components/baseline-tracker/baseline-tracker.component';
import { BaselineMarkEntryComponent } from './components/baseline-mark-entry/baseline-mark-entry.component';
import { BaselineViewComponent } from './components/baseline-view/baseline-view.component';
import { BaselineEditComponent } from './components/baseline-edit/baseline-edit.component';

export const routes: Routes = [
  { path: '', component: BaselineTrackerComponent },
  { path: 'mark-entry', component: BaselineMarkEntryComponent },
  { path: 'view', component: BaselineViewComponent },
  { path: 'edit', component: BaselineEditComponent },
  { path: '**', redirectTo: '' }
];

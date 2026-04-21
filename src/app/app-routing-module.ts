import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Notebook } from './components/notebook/notebook';
import { NewNote } from './components/new-note/new-note';

const routes: Routes = [
  {path: '', component: Notebook},
  {path: 'new-note', component: NewNote},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

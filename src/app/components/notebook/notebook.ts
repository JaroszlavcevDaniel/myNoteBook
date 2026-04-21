import { Component, OnInit } from '@angular/core';
import { NotebookModel } from '../../models/notebook.model';
import { NotebookService } from '../../services/notebook-service';

@Component({
  selector: 'app-notebook',
  standalone: false,
  templateUrl: './notebook.html',
  styleUrl: './notebook.css',
})
export class Notebook implements OnInit {

  notes: NotebookModel[] = [];

  note?: NotebookModel;

  filteredNotes: NotebookModel[] = [];

  searchTerm: string = "";

  constructor(private notebookService: NotebookService) {
    
  }

  ngOnInit(): void {
    this.notes = this.notebookService.notes;
     this.filteredNotes = this.notes;
  }

  onSearch() {
    const term =  this.searchTerm.toLocaleLowerCase();
    this.filteredNotes = this.notes.filter(note => 
      note.text.toLocaleLowerCase().includes(term))
  }

  done(index: number): void {
    this.notes[index].status = !this.notes[index].status;
    this.notebookService.saveNote();
  }

  deleteNote(id: number): void {
    if(confirm('Are you sure, you want to delete this task?')) {
      this.notebookService.deleteNote(id);
  }
  }

 

}

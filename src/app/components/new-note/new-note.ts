import { NotebookService } from './../../services/notebook-service';
import { NotebookModel } from './../../models/notebook.model';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-note',
  standalone: false,
  templateUrl: './new-note.html',
  styleUrl: './new-note.css',
})
export class NewNote {

  newNote = {id: 0, text: "", status: false};

  constructor(private notebookService: NotebookService, private router: Router) {
  }

    addNote() {
      this.notebookService.addNote(this.newNote);
      this.router.navigate(['/'])
  }
}

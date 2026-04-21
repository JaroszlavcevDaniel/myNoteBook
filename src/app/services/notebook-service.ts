import { Injectable } from '@angular/core';
import { NotebookModel } from '../models/notebook.model';

@Injectable({
  providedIn: 'root',
})
export class NotebookService {
  
  private storageKey = "NoteBookKey";

   notes: NotebookModel[] = [

    {id: 1, text: 'I have to learn Angular better', status: false},
    {id: 2, text: 'I have to check React also', status: false},
    {id: 3, text: 'I have to change the exhaust on my bike', status: false},
    {id: 4, text: 'I have to check jobs again', status: false},

  ];

  note?: NotebookModel;

   constructor() {
    this.loadNotes();
  }

    getNoteById(id: number): NotebookModel | undefined {
    return this.notes.find(note => note.id === id)
  }

    addNote(note: NotebookModel) {
    const nextId = Date.now();
    this.notes.push({...note, id: nextId});
    this.saveNote();
  }

    saveNote() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.notes))
  }

    private loadNotes() {
    const data = localStorage.getItem(this.storageKey);
    if(data) {
      this.notes = JSON.parse(data);
    }
    else {
      this.notes = [

                  {id: 1, text: 'I have to learn Angular better', status: false},
                  {id: 2, text: 'I have to check React also', status: false},
                  {id: 3, text: 'I have to change the exhaust on my bike', status: false},
                  {id: 4, text: 'I have to check jobs again', status: false},

                  ];
                }
               }
    deleteNote(id: number): void {
    this.notes = this.notes.filter(note => note.id !== id);
    this.saveNote();
  }


}

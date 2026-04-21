import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewNote } from './new-note';

describe('NewNote', () => {
  let component: NewNote;
  let fixture: ComponentFixture<NewNote>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewNote]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewNote);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

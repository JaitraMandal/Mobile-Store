import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditPhoneDialogComponent } from './add-edit-phone-dialog.component';

describe('AddEditPhoneDialogComponent', () => {
  let component: AddEditPhoneDialogComponent;
  let fixture: ComponentFixture<AddEditPhoneDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditPhoneDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditPhoneDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletePhoneDialogComponent } from './delete-phone-dialog.component';

describe('DeletePhoneDialogComponent', () => {
  let component: DeletePhoneDialogComponent;
  let fixture: ComponentFixture<DeletePhoneDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeletePhoneDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletePhoneDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

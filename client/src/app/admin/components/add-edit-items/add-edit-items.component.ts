import { Component, OnInit, ViewChild } from '@angular/core';
import { HostService } from '../../services/hostService';
import { PhoneDTO } from '../../models/Phone';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import {MatTable, MatTableModule} from '@angular/material/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-edit-items',
  standalone: true,
  imports: [
    MatCardModule,
    ReactiveFormsModule,
    RouterModule,
    MatButtonModule,
    MatTableModule,
    FormsModule,
    CommonModule,
  ],
  providers: [HostService, FormBuilder],
  templateUrl: './add-edit-items.component.html',
  styleUrl: './add-edit-items.component.css',
})
export class AddEditItemsComponent implements OnInit {
  public allPhones: PhoneDTO[] = [];
  public displayedColumns: string[] = [
    'model',
    'brandName',
    'price',
    'ram',
    'storage',
    'camera',
    'imageSource',
    'inStock',
    'action',
  ];
  public allowUpdate: boolean = false;
  public newPhone: boolean = false;
  public emptyPhone: any = {};

  @ViewChild(MatTable, { static: false }) table: MatTable<any> | undefined;
  //@ViewChild(MatTable) table: MatTable<PhoneDTO> | undefined;

  constructor(private hostService: HostService) {}

  ngOnInit() {
    this.getAllPhones();
  }

  public getAllPhones() {
    this.hostService.getAllPhones().subscribe((res: PhoneDTO[]) => {
      this.allPhones = res;
    });
  }

  public add() {
    this.newPhone = true;
    // let dummyPhone = new PhoneDTO();
    // this.allPhones.push(dummyPhone);
    //this.emptyPhone._id = '';
    this.emptyPhone.model = '';
    this.emptyPhone.brandName = '';
    this.emptyPhone.price = 0;
    this.emptyPhone.ram = 0;
    this.emptyPhone.storage = 0;
    this.emptyPhone.camera = '';
    this.emptyPhone.imageSource = '';
    this.emptyPhone.inStock = 0;
    this.emptyPhone.searchTags = [];
    this.allPhones.push(this.emptyPhone);
    this.table?.renderRows();
    this.allowUpdate = true;
  }

  public editPhone(phone: PhoneDTO) {
    this.allowUpdate = true;
  }

  public deletePhone(phone: PhoneDTO) {
    this.allowUpdate = false;
    this.hostService.deletePhone(phone._id).subscribe((res: PhoneDTO) => {
      this.getAllPhones();
    });
  }

  public save(phone: PhoneDTO) {
    this.allowUpdate = false;
    if (this.newPhone) {
      this.hostService.addPhone(phone._id, phone).subscribe((res: PhoneDTO) => {
        this.getAllPhones();
      });
    } else {
      this.hostService
        .editPhone(phone._id, phone)
        .subscribe((res: PhoneDTO) => {
          this.getAllPhones();
        });
    }
    this.newPhone = false;
  }

  public revert(phone: PhoneDTO) {
    this.allowUpdate = false;
    this.newPhone = false;
    this.getAllPhones();
  }
}

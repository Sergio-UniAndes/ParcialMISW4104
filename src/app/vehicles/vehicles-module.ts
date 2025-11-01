import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { VehicleList } from './components/vehicle-list/vehicle-list';

@NgModule({
  declarations: [VehicleList],
  imports: [CommonModule, MatTableModule, MatDividerModule],
  exports: [VehicleList],
})
export class VehiclesModule {}

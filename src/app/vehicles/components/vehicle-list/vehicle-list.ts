import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Vehicle } from '../../interfaces/vehicle';
import { VehicleService } from '../../services/vehicle-service';

@Component({
  selector: 'app-vehicle-list',
  standalone: false,
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.css',
})
export class VehicleList implements OnInit {
  dataSource = new MatTableDataSource<Vehicle>();
  displayedColumns: string[] = ['#', 'Marca', 'Linea', 'Modelo'];
  vehicleCountByBrand: { [key: string]: number } = {};

  constructor(private readonly vehicleService: VehicleService) {}

  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe((data) => {
      this.dataSource.data = data;
      this.calculateVehicleCountByBrand(data);
    });
  }

  private calculateVehicleCountByBrand(vehicles: Vehicle[]): void {
    this.vehicleCountByBrand = vehicles.reduce((acc, vehicle) => {
      acc[vehicle.marca] = (acc[vehicle.marca] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });
  }

  getBrandKeys(): string[] {
    return Object.keys(this.vehicleCountByBrand);
  }
}

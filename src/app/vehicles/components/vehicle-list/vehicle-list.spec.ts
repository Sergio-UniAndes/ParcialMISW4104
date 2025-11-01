import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { of } from 'rxjs';
import { Vehicle } from '../../interfaces/vehicle';
import { VehicleService } from '../../services/vehicle-service';
import { VehicleList } from './vehicle-list';

describe('VehicleList', () => {
  let component: VehicleList;
  let fixture: ComponentFixture<VehicleList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VehicleList],
      imports: [MatTableModule, MatDividerModule],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create table with 3 rows plus header for 3 vehicles', () => {
    const mockVehicles: Vehicle[] = [
      {
        id: 1,
        marca: 'Renault',
        linea: 'Kangoo',
        referencia: 'VU Express',
        modelo: 2017,
        kilometraje: 93272,
        color: 'Blanco',
        imagen: 'https://cdn.group.renault.com/ren/co/vehicles/kangoo.png',
      },
      {
        id: 2,
        marca: 'Chevrolet',
        linea: 'Spark',
        referencia: 'Life',
        modelo: 2018,
        kilometraje: 55926,
        color: 'Plata',
        imagen: 'https://cdn.chevrolet.com.ec/vehiculos/spark.png',
      },
      {
        id: 3,
        marca: 'Nissan',
        linea: 'March',
        referencia: 'Sense',
        modelo: 2019,
        kilometraje: 31298,
        color: 'Rojo',
        imagen: 'https://cdn.nissan.com.co/vehiculos/march.png',
      },
    ];

    const vehicleService = TestBed.inject(VehicleService);
    spyOn(vehicleService, 'getVehicles').and.returnValue(of(mockVehicles));

    component.ngOnInit();
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const headerRows = compiled.querySelectorAll('tr.mat-mdc-header-row');
    const dataRows = compiled.querySelectorAll('tr.mat-mdc-row');

    expect(headerRows.length).toBe(1);
    expect(dataRows.length).toBe(3);
  });
});

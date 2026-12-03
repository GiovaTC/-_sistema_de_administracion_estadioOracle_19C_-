import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  EstadioService,
  Estadio
} from '../app/services/estadio.service';

@Component({
  selector: 'app-estadio-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estadio-dashboard.component.html'
})
export class EstadioDashboardComponent
  implements OnInit {

  estadios: Estadio[] = [];

  constructor(
    private estadioService: EstadioService
  ) {}

  ngOnInit(): void {
    this.cargarEstadios();
  }

  cargarEstadios(): void {

    this.estadioService.listar().subscribe({
      next: (data) => {
        this.estadios = data;
      },
      error: (error) => {
        console.error(
          'Error consultando estadios',
          error
        );
      }
    });

  }
}
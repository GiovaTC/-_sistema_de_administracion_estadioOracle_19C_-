
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">

      <h1>Administración del Estadio</h1>

      <p>
        Panel principal de gestión deportiva
      </p>

      <div class="dashboard-grid">

        <div class="dashboard-card">
          <h2>Estadios</h2>
          <p>Administración de instalaciones</p>
        </div>

        <div class="dashboard-card">
          <h2>Reservas</h2>
          <p>Gestión de campos deportivos</p>
        </div>

        <div class="dashboard-card">
          <h2>Eventos</h2>
          <p>Programación de eventos</p>
        </div>

        <div class="dashboard-card">
          <h2>Mantenimiento</h2>
          <p>Control de infraestructura</p>
        </div>

      </div>

    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 30px;
      font-family: Arial, sans-serif;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns:
        repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 25px;
    }

    .dashboard-card {
      padding: 25px;
      border-radius: 10px;
      background: #f1f5f9;
      border-left: 5px solid #2563eb;
    }

    h1 {
      color: #1e293b;
    }

    h2 {
      color: #2563eb;
    }
  `]
})
export class DashboardComponent {}

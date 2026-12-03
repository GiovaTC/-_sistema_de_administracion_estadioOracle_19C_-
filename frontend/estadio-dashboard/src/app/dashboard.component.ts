
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="dashboard-container">

      <h1>Estadio de Fútbol</h1>

      <h2>Panel de administración</h2>

      <section class="dashboard-grid">

        <article class="dashboard-card">
          <h3>Reservas</h3>
          <p>Administración de reservas del campo.</p>
        </article>

        <article class="dashboard-card">
          <h3>Eventos</h3>
          <p>Gestión de eventos deportivos.</p>
        </article>

        <article class="dashboard-card">
          <h3>Mantenimiento</h3>
          <p>Control del mantenimiento del estadio.</p>
        </article>

        <article class="dashboard-card">
          <h3>Disponibilidad</h3>
          <p>Consulta de disponibilidad del campo.</p>
        </article>

      </section>

    </main>
  `,
  styles: [`
    .dashboard-container {
      padding: 30px;
      font-family: Arial, sans-serif;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-top: 25px;
    }

    .dashboard-card {
      padding: 24px;
      border-radius: 10px;
      background: #f2f5f9;
      border: 1px solid #dce3eb;
    }

    .dashboard-card h3 {
      color: #17365d;
    }
  `]
})
export class DashboardComponent {}

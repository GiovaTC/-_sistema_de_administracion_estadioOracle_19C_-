
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-eventos',
  standalone: true,
  imports: [CommonModule],

  template: `
    <div class="eventos-container">

      <header class="eventos-header">
        <h1>Administración del Estadio</h1>

        <p>
          Panel principal de gestión deportiva
        </p>
      </header>

      <section class="eventos-grid">

        <article class="eventos-card estadios">
          <div class="card-icon">🏟️</div>
          <h2>Estadios</h2>
          <p>Administración de instalaciones deportivas</p>
          <span>Infraestructura</span>
        </article>

        <article class="eventos-card reservas">
          <div class="card-icon">📅</div>
          <h2>Reservas</h2>
          <p>Gestión de campos deportivos</p>
          <span>Disponibilidad</span>
        </article>

        <article class="eventos-card programacion">
          <div class="card-icon">⚽</div>
          <h2>Eventos</h2>
          <p>Programación de partidos y eventos deportivos</p>
          <span>Programación</span>
        </article>

        <article class="eventos-card mantenimiento">
          <div class="card-icon">🔧</div>
          <h2>Mantenimiento</h2>
          <p>Control de infraestructura y mantenimiento</p>
          <span>Operaciones</span>
        </article>

      </section>

      <footer class="eventos-footer">
        <p>
          Sistema de Administración Deportiva
          | Estadio API
        </p>
      </footer>

    </div>
  `,

  styles: [`
    :host {
      display: block;
      min-height: 100%;
    }

    .eventos-container {
      padding: 30px;
      font-family: Arial, sans-serif;
      background: #f8fafc;
      min-height: 100vh;
      box-sizing: border-box;
    }

    .eventos-header {
      margin-bottom: 30px;
    }

    h1 {
      color: #1e293b;
      font-size: 28px;
      margin-bottom: 10px;
    }

    .eventos-header p {
      color: #64748b;
      font-size: 16px;
    }

    .eventos-grid {
      display: grid;
      grid-template-columns:
        repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-top: 25px;
    }

    .eventos-card {
      padding: 25px;
      border-radius: 12px;
      background: #ffffff;
      border-left: 5px solid #2563eb;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
      transition: transform 0.2s ease,
                  box-shadow 0.2s ease;
    }

    .eventos-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.10);
    }

    .card-icon {
      font-size: 35px;
      margin-bottom: 15px;
    }

    .eventos-card h2 {
      color: #2563eb;
      font-size: 21px;
    }

    .eventos-card p {
      color: #475569;
      line-height: 1.5;
      min-height: 45px;
    }

    .eventos-card span {
      display: inline-block;
      margin-top: 10px;
      padding: 6px 12px;
      background: #eff6ff;
      color: #1d4ed8;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
    }

    .estadios {
      border-left-color: #2563eb;
    }

    .reservas {
      border-left-color: #16a34a;
    }

    .programacion {
      border-left-color: #ea580c;
    }

    .mantenimiento {
      border-left-color: #9333ea;
    }

    .eventos-footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
      color: #64748b;
      text-align: center;
      font-size: 13px;
    }

    @media (max-width: 600px) {
      .eventos-container {
        padding: 18px;
      }

      h1 {
        font-size: 23px;
      }
    }
  `]
})

export class EventosComponent {}

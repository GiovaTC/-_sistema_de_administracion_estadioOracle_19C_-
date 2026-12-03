
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Estadio } from '../models/estadio.model';
import { EstadioService } from '../services/estadio.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],

  template: `
    <main class="dashboard-container">

      <header class="header">
        <div>
          <h1>Estadio de Fútbol</h1>
          <p>Panel de administración</p>
        </div>

        <span class="status">Sistema conectado</span>
      </header>

      <section class="dashboard-grid">

        <article class="dashboard-card">
          <span>Estadios registrados</span>
          <h2>{{ estadios.length }}</h2>
        </article>

        <article class="dashboard-card">
          <span>Disponibles</span>
          <h2>{{ contarEstado('DISPONIBLE') }}</h2>
        </article>

        <article class="dashboard-card">
          <span>En mantenimiento</span>
          <h2>{{ contarEstado('MANTENIMIENTO') }}</h2>
        </article>

      </section>

      <section class="form-container">

        <h2>
          {{ editando ? 'Editar estadio' : 'Registrar estadio' }}
        </h2>

        <form (ngSubmit)="guardar()">

          <div class="form-grid">

            <div>
              <label>Nombre del estadio</label>
              <input
                type="text"
                name="nombre"
                [(ngModel)]="formulario.nombre"
                required
                placeholder="Nombre del estadio">
            </div>

            <div>
              <label>Ciudad</label>
              <input
                type="text"
                name="ciudad"
                [(ngModel)]="formulario.ciudad"
                required
                placeholder="Ciudad">
            </div>

            <div>
              <label>Dirección</label>
              <input
                type="text"
                name="direccion"
                [(ngModel)]="formulario.direccion"
                required
                placeholder="Dirección">
            </div>

            <div>
              <label>Capacidad</label>
              <input
                type="number"
                name="capacidad"
                [(ngModel)]="formulario.capacidad"
                required
                min="1"
                placeholder="Número de espectadores">
            </div>

            <div>
              <label>Estado</label>
              <select
                name="estado"
                [(ngModel)]="formulario.estado">

                <option value="DISPONIBLE">Disponible</option>
                <option value="MANTENIMIENTO">Mantenimiento</option>
                <option value="NO DISPONIBLE">No disponible</option>

              </select>
            </div>

          </div>

          <div class="actions">

            <button type="submit" class="btn-primary">
              {{ editando ? 'Actualizar estadio' : 'Guardar estadio' }}
            </button>

            <button
              type="button"
              class="btn-secondary"
              (click)="limpiar()">
              Cancelar
            </button>

          </div>

        </form>

      </section>

      <section class="table-container">

        <div class="table-header">
          <h2>Estadios registrados</h2>

          <button class="btn-refresh" (click)="cargarEstadios()">
            Actualizar lista
          </button>
        </div>

        <p *ngIf="cargando">Cargando información...</p>

        <p class="error" *ngIf="error">
          {{ error }}
        </p>

        <div class="table-responsive">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Ciudad</th>
                <th>Dirección</th>
                <th>Capacidad</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>

              <tr *ngFor="let estadio of estadios">

                <td>{{ estadio.id }}</td>
                <td>{{ estadio.nombre }}</td>
                <td>{{ estadio.ciudad }}</td>
                <td>{{ estadio.direccion }}</td>
                <td>{{ estadio.capacidad }}</td>

                <td>
                  <span class="badge-status"
                    [ngClass]="claseEstado(estadio.estado)">
                    {{ estadio.estado }}
                  </span>
                </td>

                <td class="table-actions">

                  <button
                    class="btn-edit"
                    (click)="editar(estadio)">
                    Editar
                  </button>

                  <button
                    class="btn-delete"
                    (click)="eliminar(estadio)">
                    Eliminar
                  </button>

                </td>

              </tr>

              <tr *ngIf="!cargando && estadios.length === 0">
                <td colspan="7">
                  No hay estadios registrados.
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>
  `,

  styles: [`

    :host {
      display: block;
      min-height: 100vh;
      background: #f4f6fa;
      color: #243247;
      font-family: Arial, sans-serif;
    }

    .dashboard-container {
      padding: 30px;
      max-width: 1400px;
      margin: auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 30px;
    }

    h1 {
      color: #17365d;
      margin-bottom: 5px;
    }

    .header p {
      color: #64748b;
    }

    .status {
      background: #dcfce7;
      color: #166534;
      padding: 10px 15px;
      border-radius: 20px;
      font-size: 13px;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(
        auto-fit, minmax(200px, 1fr)
      );
      gap: 20px;
      margin-bottom: 30px;
    }

    .dashboard-card,
    .form-container,
    .table-container {
      background: white;
      padding: 24px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 3px 10px rgba(0,0,0,.04);
    }

    .dashboard-card span {
      color: #64748b;
    }

    .dashboard-card h2 {
      color: #17365d;
      font-size: 30px;
      margin-bottom: 0;
    }

    .form-container,
    .table-container {
      margin-bottom: 25px;
    }

    h2 {
      color: #17365d;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(
        auto-fit, minmax(220px, 1fr)
      );
      gap: 18px;
      margin-top: 20px;
    }

    label {
      display: block;
      font-weight: bold;
      margin-bottom: 8px;
      font-size: 14px;
    }

    input, select {
      box-sizing: border-box;
      width: 100%;
      padding: 12px;
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      outline: none;
    }

    input:focus, select:focus {
      border-color: #2563eb;
    }

    .actions {
      display: flex;
      gap: 10px;
      margin-top: 22px;
      flex-wrap: wrap;
    }

    button {
      border: none;
      padding: 10px 15px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
    }

    .btn-primary {
      background: #17365d;
      color: white;
    }

    .btn-secondary {
      background: #e2e8f0;
      color: #334155;
    }

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    .btn-refresh {
      background: #2563eb;
      color: white;
    }

    .table-responsive {
      overflow-x: auto;
      margin-top: 20px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 850px;
    }

    th, td {
      padding: 14px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }

    th {
      background: #f1f5f9;
      color: #17365d;
    }

    .badge-status {
      padding: 6px 10px;
      border-radius: 15px;
      font-size: 12px;
    }

    .disponible {
      background: #dcfce7;
      color: #166534;
    }

    .mantenimiento {
      background: #fef3c7;
      color: #92400e;
    }

    .no-disponible {
      background: #fee2e2;
      color: #991b1b;
    }

    .table-actions {
      display: flex;
      gap: 6px;
    }

    .btn-edit {
      background: #f59e0b;
      color: white;
    }

    .btn-delete {
      background: #dc2626;
      color: white;
    }

    .error {
      color: #dc2626;
    }

    @media (max-width: 600px) {
      .dashboard-container {
        padding: 15px;
      }
    }

  `]
})

export class DashboardComponent implements OnInit {

  estadios: Estadio[] = [];

  cargando = false;
  error = '';

  editando = false;
  idEditar?: number;

  formulario: Estadio = this.nuevoFormulario();

  constructor(private estadioService: EstadioService) {}

  ngOnInit(): void {
    this.cargarEstadios();
  }

  nuevoFormulario(): Estadio {
    return {
      nombre: '',
      ciudad: '',
      direccion: '',
      capacidad: 1,
      estado: 'DISPONIBLE'
    };
  }

  cargarEstadios(): void {

    this.cargando = true;
    this.error = '';

    this.estadioService.listar().subscribe({

      next: (data) => {
        this.estadios = data;
        this.cargando = false;
      },

      error: (err) => {
        this.error = 'No fue posible consultar los estadios.';
        this.cargando = false;
        console.error(err);
      }

    });
  }

  guardar(): void {

    if (
      !this.formulario.nombre.trim() ||
      !this.formulario.ciudad.trim() ||
      !this.formulario.direccion.trim() ||
      !Number.isInteger(Number(this.formulario.capacidad)) ||
      Number(this.formulario.capacidad) < 1
    ) {
      alert('Verifica los datos del formulario.');
      return;
    }

    const operacion = this.editando && this.idEditar !== undefined
      ? this.estadioService.actualizar(
          this.idEditar, this.formulario
        )
      : this.estadioService.guardar(this.formulario);

    operacion.subscribe({

      next: () => {
        alert(
          this.editando
            ? 'Estadio actualizado correctamente.'
            : 'Estadio registrado correctamente.'
        );

        this.limpiar();
        this.cargarEstadios();
      },

      error: (err) => {
        console.error(err);
        alert('Error al guardar el estadio.');
      }

    });
  }

  editar(estadio: Estadio): void {

    this.editando = true;
    this.idEditar = estadio.id;

    this.formulario = {
      nombre: estadio.nombre,
      ciudad: estadio.ciudad,
      direccion: estadio.direccion,
      capacidad: estadio.capacidad,
      estado: estadio.estado
    };

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(estadio: Estadio): void {

    if (estadio.id === undefined) return;

    const confirmar = confirm(
      `¿Deseas eliminar el estadio ${estadio.nombre}?`
    );

    if (!confirmar) return;

    this.estadioService.eliminar(estadio.id).subscribe({

      next: () => {
        alert('Estadio eliminado correctamente.');
        this.cargarEstadios();
      },

      error: (err) => {
        console.error(err);
        alert('No fue posible eliminar el estadio.');
      }

    });
  }

  limpiar(): void {
    this.formulario = this.nuevoFormulario();
    this.editando = false;
    this.idEditar = undefined;
  }

  contarEstado(estado: string): number {
    return this.estadios.filter(
      e => e.estado?.trim().toUpperCase() === estado
    ).length;
  }

  claseEstado(estado: string): string {

    const valor = estado?.trim().toUpperCase();

    if (valor === 'DISPONIBLE') return 'disponible';

    if (valor === 'MANTENIMIENTO') return 'mantenimiento';

    return 'no-disponible';
  }

}

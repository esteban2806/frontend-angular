import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // 👈 ESTO ES CLAVE
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  nuevoEquipo: string = '';
  equipos: any[] = [];
  tablaPosiciones: any[] = [];
  partidos: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.cargarEquipos();
    this.cargarTabla();
    this.cargarPartidos();
  }

  cargarEquipos() {
    this.api.obtenerEquipos().subscribe(data => this.equipos = data);
  }

  cargarTabla() {
    this.api.obtenerStandings().subscribe(data => this.tablaPosiciones = data);
  }

  cargarPartidos() {
    this.api.obtenerPartidos().subscribe(data => this.partidos = data);
  }

  registrarEquipo() {
    if (!this.nuevoEquipo.trim()) return;
    this.api.registrarEquipo(this.nuevoEquipo).subscribe(() => {
      this.nuevoEquipo = '';
      this.cargarEquipos();
      this.cargarTabla();
    });
  }

  actualizarResultado(id: number, home: number, away: number) {
    this.api.actualizarResultado(id, home, away).subscribe(() => {
      this.cargarTabla();
      this.cargarPartidos();
    });
  }
  eliminarEquipo(id: number) {
    if (!confirm('¿Seguro que deseas eliminar este equipo?')) return;

    this.api.eliminarEquipo(id).subscribe(() => {
      alert('Equipo eliminado correctamente');
      this.cargarEquipos();
      this.cargarTabla();
    });
  }
  
}

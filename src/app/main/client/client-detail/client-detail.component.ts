import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ComplianceStateService } from '../../../core/services/compliance-state.service';
import { Client, Note, Scan, Alert } from '../../../core/data/sanctions-data';

@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './client-detail.component.html',
  styleUrls: ['./client-detail.component.scss']
})
export class ClientDetailComponent implements OnInit {
  clientId!: string;
  client?: Client;
  notes: Note[] = [];
  scans: Scan[] = [];
  alerts: Alert[] = [];
  newNoteContent = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stateService: ComplianceStateService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.clientId = id;
        this.loadClientData();
      }
    });
  }

  loadClientData() {
    this.client = this.stateService.getClient(this.clientId);
    if (!this.client) {
      alert('Client introuvable');
      this.router.navigate(['/clients']);
      return;
    }

    this.notes = this.stateService.getNotesList(this.clientId);
    
    // Sort scans and alerts descending
    this.stateService.scans$.subscribe(allScans => {
      this.scans = allScans.filter(s => s.client_id === this.clientId).sort((a, b) => b.scan_date.localeCompare(a.scan_date));
    });

    this.stateService.alerts$.subscribe(allAlerts => {
      this.alerts = allAlerts.filter(a => a.client_id === this.clientId);
    });
  }

  saveNote() {
    if (!this.newNoteContent.trim()) return;
    this.stateService.addNote(this.clientId, this.newNoteContent.trim());
    this.newNoteContent = '';
    this.notes = this.stateService.getNotesList(this.clientId);
  }

  runManualScan() {
    if (!this.client) return;
    this.stateService.runSingleScan(this.clientId);
    this.loadClientData();
    alert('Scan KYC/AML terminé avec succès ! Les scores ont été recalculés.');
  }

  deleteClient() {
    if (confirm('Êtes-vous sûr de vouloir supprimer définitivement ce client et tout son historique ?')) {
      this.stateService.deleteClient(this.clientId);
      this.router.navigate(['/clients']);
    }
  }

  getInitials(name: string): string {
    if (!name) return 'CL';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  getStrokeDashOffset(score: number): number {
    // 2 * pi * r = 2 * 3.14159 * 40 = 251.32
    const circumference = 251.32;
    return circumference - (score / 100) * circumference;
  }

  generateKycReport() {
    window.print();
  }
}

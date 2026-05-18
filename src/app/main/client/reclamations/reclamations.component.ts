import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ComplianceStateService } from '../../../core/services/compliance-state.service';
import { Reclamation, Client } from '../../../core/data/sanctions-data';

@Component({
  selector: 'app-reclamations',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './reclamations.component.html',
  styleUrl: './reclamations.component.scss'
})
export class ReclamationsComponent implements OnInit {
  reclamations: Reclamation[] = [];
  clients: Client[] = [];
  selectedReclamation: Reclamation | null = null;
  activeTab: 'ALL' | 'RECEIVED' | 'ANALYSIS' | 'WAITING' | 'RESOLVED' = 'ALL';

  // Create Modal Toggles & Payload
  showCreateModal = false;
  newRecla = {
    client_id: '',
    subject: '',
    description: '',
    priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT',
    assigned_to: 'Alice Morel'
  };

  constructor(private stateService: ComplianceStateService) {}

  ngOnInit(): void {
    this.clients = this.stateService.getClientsList();
    
    this.stateService.reclamations$.subscribe(all => {
      this.reclamations = all;
      // Auto-select first if none is selected
      if (all.length > 0 && !this.selectedReclamation) {
        this.selectedReclamation = all[0];
      } else if (this.selectedReclamation) {
        // Refresh currently selected details
        const refreshed = all.find(r => r.id === this.selectedReclamation!.id);
        if (refreshed) this.selectedReclamation = refreshed;
      }
    });

    // Seeding sample reclamation if empty
    if (this.reclamations.length === 0 && this.clients.length > 0) {
      this.seedSampleReclamation();
    }
  }

  seedSampleReclamation() {
    const target = this.clients.find(c => c.type === 'MORALE') || this.clients[0];
    this.stateService.createReclamation({
      client_id: target.id,
      subject: 'Contestation indemnisation - Cargaison volée',
      description: 'Le client conteste le montant d\'indemnisation versé pour le vol de sa marchandise de transport en transit.',
      priority: 'URGENT',
      assigned_to: 'Alice Morel'
    });
  }

  selectReclamation(r: Reclamation) {
    this.selectedReclamation = r;
  }

  setTab(t: 'ALL' | 'RECEIVED' | 'ANALYSIS' | 'WAITING' | 'RESOLVED') {
    this.activeTab = t;
  }

  getFilteredReclamations(): Reclamation[] {
    if (this.activeTab === 'ALL') return this.reclamations;
    if (this.activeTab === 'RESOLVED') {
      return this.reclamations.filter(r => ['CLOSED', 'RESOLVED_ACCEPTED', 'RESOLVED_REJECTED'].includes(r.status));
    }
    return this.reclamations.filter(r => r.status === this.activeTab);
  }

  getCount(status: string): number {
    if (status === 'RESOLVED') {
      return this.reclamations.filter(r => ['CLOSED', 'RESOLVED_ACCEPTED', 'RESOLVED_REJECTED'].includes(r.status)).length;
    }
    return this.reclamations.filter(r => r.status === status).length;
  }

  updateStatus(status: string, note?: string) {
    if (!this.selectedReclamation) return;
    this.stateService.updateReclamationStatus(
      this.selectedReclamation.id,
      status,
      note || `Dossier passé à l'état ${this.getTimelineStatusLabel(status)}`,
      'Alice Morel'
    );
  }

  openCreateModal() {
    this.newRecla = {
      client_id: this.clients[0]?.id || '',
      subject: '',
      description: '',
      priority: 'MEDIUM',
      assigned_to: 'Alice Morel'
    };
    this.showCreateModal = true;
  }

  closeCreateModal() {
    this.showCreateModal = false;
  }

  submitReclamation() {
    if (!this.newRecla.client_id || !this.newRecla.subject || !this.newRecla.description) {
      alert('Veuillez compléter tous les champs requis.');
      return;
    }
    const created = this.stateService.createReclamation({
      client_id: this.newRecla.client_id,
      subject: this.newRecla.subject,
      description: this.newRecla.description,
      priority: this.newRecla.priority,
      assigned_to: this.newRecla.assigned_to
    });
    this.selectedReclamation = created;
    this.closeCreateModal();
    alert('Réclamation client enregistrée avec succès.');
  }

  getTimelineStatusLabel(status: string): string {
    switch (status) {
      case 'RECEIVED': return 'Reçu / Enregistré';
      case 'ACKNOWLEDGED': return 'Accusé d\'envoi transmis';
      case 'ANALYSIS': return 'En Analyse Réglementaire';
      case 'WAITING': return 'En attente de pièces client';
      case 'CLOSED': return 'Clôturé / Résolu';
      case 'ESCALATED': return 'Escaladé à la Conformité';
      default: return status;
    }
  }

  getTimelineIcon(status: string): string {
    switch (status) {
      case 'RECEIVED': return 'inbox';
      case 'ACKNOWLEDGED': return 'send';
      case 'ANALYSIS': return 'analytics';
      case 'WAITING': return 'hourglass_empty';
      case 'CLOSED': return 'task_alt';
      case 'ESCALATED': return 'security';
      default: return 'info';
    }
  }
}

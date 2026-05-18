import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ComplianceStateService } from '../../../core/services/compliance-state.service';
import { Alert, Client } from '../../../core/data/sanctions-data';

@Component({
  selector: 'app-investigation-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './investigation-detail.component.html',
  styleUrls: ['./investigation-detail.component.scss']
})
export class InvestigationDetailComponent implements OnInit {
  alertId!: string;
  alert?: Alert;
  client?: Client;
  
  checklist = [
    { title: 'Vérification KYC initiale', desc: 'Contrôle des pièces justificatives fournies par le client.', status: 'DONE' },
    { title: 'Analyse des listes d\'embargos', desc: 'Revue des critères géographiques et interdictions territoriales.', status: 'DONE' },
    { title: 'Contre-vérification TRACFIN & PPE', desc: 'Examen approfondi des indices de proximité avec des personnes politiquement exposées.', status: 'TODO' },
    { title: 'Justification de conformité', desc: 'Rdaction du mémo de justification de conformité réglementaire.', status: 'TODO' }
  ];

  auditTrail: any[] = [];
  showResolutionModal = false;
  resolutionType: 'FALSE_POSITIVE' | 'CONFIRMED' = 'FALSE_POSITIVE';
  justificationText = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stateService: ComplianceStateService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.alertId = id;
        this.loadAlertData();
      }
    });
  }

  loadAlertData() {
    this.alert = this.stateService.getAlert(this.alertId);
    if (!this.alert) {
      alert('Alerte d\'investigation introuvable');
      this.router.navigate(['/investigations']);
      return;
    }

    this.client = this.stateService.getClient(this.alert.client_id);
    this.loadAuditTrail();
  }

  loadAuditTrail() {
    this.auditTrail = [
      { date: this.alert!.created_at, action: 'Alerte générée automatiquement par le scanner AML', author: 'Système', note: `Similitude de ${this.alert!.similarity_score}% identifiée avec ${this.alert!.sanction_name} (${this.alert!.source}).` }
    ];

    if (this.alert!.status !== 'ACTIVE') {
      this.auditTrail.unshift({
        date: new Date().toISOString(),
        action: `Résolution du dossier comme ${this.alert!.status === 'RESOLVED' ? 'FAUX POSITIF' : 'CONFIRMÉ'}`,
        author: 'Alice Morel',
        note: `Instruction close avec le motif : "${this.alert!.resolution_note || '—'}"`
      });
      
      // Mark all checklist steps as DONE
      this.checklist.forEach(step => step.status = 'DONE');
    }
  }

  toggleStep(idx: number) {
    if (this.alert?.status !== 'ACTIVE') return; // Read-only once resolved
    const current = this.checklist[idx].status;
    this.checklist[idx].status = current === 'DONE' ? 'TODO' : 'DONE';
    
    // Add to audit trail in-memory
    this.auditTrail.unshift({
      date: new Date().toISOString(),
      action: `Mise à jour du protocole de conformité`,
      author: 'Alice Morel',
      note: `Étape "${this.checklist[idx].title}" marquée comme ${this.checklist[idx].status === 'DONE' ? 'COMPLÉTÉE' : 'EN ATTENTE'}.`
    });
  }

  getStrokeDashOffset(score: number): number {
    // 2 * pi * r = 2 * 3.14159 * 58 = 364.4
    const circumference = 364.4;
    return circumference - (score / 100) * circumference;
  }

  openResolutionDialog() {
    this.justificationText = '';
    this.showResolutionModal = true;
  }

  closeResolutionDialog() {
    this.showResolutionModal = false;
  }

  submitResolution() {
    if (!this.justificationText.trim()) {
      alert('Veuillez saisir une note de justification réglementaire.');
      return;
    }

    this.stateService.resolveAlert(
      this.alertId,
      this.resolutionType === 'FALSE_POSITIVE' ? 'RESOLVED' : 'BLOCKED',
      this.justificationText.trim(),
      'Alice Morel'
    );

    this.showResolutionModal = false;
    alert('Le dossier d\'investigation a été clôturé avec succès et archivé dans le registre d\'audit.');
    this.loadAlertData();
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ComplianceStateService } from '../../../core/services/compliance-state.service';
import { Client, BeneficiaireEffectif, Gerant } from '../../../core/data/sanctions-data';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.scss']
})
export class ClientsComponent implements OnInit {
  // Observables
  clients$!: Observable<Client[]>;
  kpis$!: Observable<any>;

  // Filter States
  searchQuery$ = new BehaviorSubject<string>('');
  selectedType$ = new BehaviorSubject<string>('ALL');
  selectedRisk$ = new BehaviorSubject<string>('ALL');

  searchQuery = '';
  selectedType = 'ALL';
  selectedRisk = 'ALL';

  // Modal Dialog Form States
  showModal = false;
  submitting = false;
  modalType: 'PHYSIQUE' | 'MORALE' = 'PHYSIQUE';

  form = {
    nom: '',
    prenom: '',
    date_naissance: '',
    lieu_naissance: '',
    nationalite: 'Française',
    raison_sociale: '',
    siret: '',
    forme_juridique: 'SAS',
    date_creation: '',
    email: '',
    telephone: '',
    adresse: '',
    code_postal: '',
    ville: '',
    pays: 'France',
    nif: ''
  };

  gerant: Gerant = {
    nom: '',
    prenom: '',
    date_naissance: '',
    nationalite: ''
  };

  ubes: BeneficiaireEffectif[] = [];

  constructor(
    private stateService: ComplianceStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.kpis$ = this.stateService.getDashboardKpis();

    // Combine list and filters reactively
    this.clients$ = combineLatest([
      this.stateService.clients$,
      this.searchQuery$,
      this.selectedType$,
      this.selectedRisk$
    ]).pipe(
      map(([clients, search, type, risk]) => {
        let list = [...clients];

        // 1. Text Search Filter
        if (search.trim()) {
          const q = search.toLowerCase().trim();
          list = list.filter(c => {
            const displayName = c.type === 'PHYSIQUE' ? `${c.prenom || ''} ${c.nom || ''}` : (c.raison_sociale || '');
            return displayName.toLowerCase().includes(q) ||
                   (c.siret && c.siret.includes(q)) ||
                   (c.email && c.email.toLowerCase().includes(q));
          });
        }

        // 2. Type Filter
        if (type !== 'ALL') {
          list = list.filter(c => c.type === type);
        }

        // 3. Risk Filter
        if (risk !== 'ALL') {
          list = list.filter(c => c.risk_level === risk);
        }

        return list;
      })
    );
  }

  // Filter triggers
  onSearchChange() {
    this.searchQuery$.next(this.searchQuery);
  }

  onTypeChange() {
    this.selectedType$.next(this.selectedType);
  }

  onRiskChange() {
    this.selectedRisk$.next(this.selectedRisk);
  }

  // Init Form
  resetForm() {
    this.form = {
      nom: '',
      prenom: '',
      date_naissance: '',
      lieu_naissance: '',
      nationalite: 'Française',
      raison_sociale: '',
      siret: '',
      forme_juridique: 'SAS',
      date_creation: '',
      email: '',
      telephone: '',
      adresse: '',
      code_postal: '',
      ville: '',
      pays: 'France',
      nif: ''
    };
    this.gerant = { nom: '', prenom: '', date_naissance: '', nationalite: '' };
    this.ubes = [];
    this.modalType = 'PHYSIQUE';
    this.showModal = false;
    this.submitting = false;
  }

  openCreateModal() {
    this.resetForm();
    this.showModal = true;
  }

  closeCreateModal() {
    this.showModal = false;
  }

  setModalType(t: 'PHYSIQUE' | 'MORALE') {
    this.modalType = t;
  }

  addUbo() {
    this.ubes.push({
      nom: '',
      prenom: '',
      pourcentage: 25,
      date_naissance: '',
      nationalite: 'Française'
    });
  }

  removeUbo(idx: number) {
    this.ubes = this.ubes.filter((_, i) => i !== idx);
  }

  submitClient() {
    if (this.modalType === 'PHYSIQUE' && (!this.form.nom || !this.form.prenom)) {
      alert('Veuillez renseigner le nom et le prénom.');
      return;
    }
    if (this.modalType === 'MORALE' && !this.form.raison_sociale) {
      alert('Veuillez renseigner la raison sociale.');
      return;
    }

    this.submitting = true;
    try {
      const payload: any = {
        type: this.modalType,
        nom: this.modalType === 'PHYSIQUE' ? this.form.nom : undefined,
        prenom: this.modalType === 'PHYSIQUE' ? this.form.prenom : undefined,
        date_naissance: this.form.date_naissance || undefined,
        lieu_naissance: this.form.lieu_naissance || undefined,
        nationalite: this.form.nationalite || undefined,
        raison_sociale: this.modalType === 'MORALE' ? this.form.raison_sociale : undefined,
        siret: this.modalType === 'MORALE' ? this.form.siret : undefined,
        forme_juridique: this.modalType === 'MORALE' ? this.form.forme_juridique : undefined,
        date_creation: this.form.date_creation || undefined,
        email: this.form.email || undefined,
        telephone: this.form.telephone || undefined,
        adresse: this.form.adresse || undefined,
        code_postal: this.form.code_postal || undefined,
        ville: this.form.ville || undefined,
        pays: this.form.pays || 'France',
        nif: this.form.nif || undefined,
        gerant: this.modalType === 'MORALE' && (this.gerant.nom || this.gerant.prenom) ? this.gerant : undefined,
        beneficiaires_effectifs: this.modalType === 'MORALE' ? this.ubes : []
      };

      const freshClient = this.stateService.createClient(payload);
      alert('Client créé avec succès ! Le scan AML initial a été déclenché.');
      this.closeCreateModal();
      this.router.navigate(['/clients', freshClient.id]);
    } catch (e) {
      alert('Une erreur est survenue lors de la création du client.');
    } finally {
      this.submitting = false;
    }
  }

  getInitials(c: Client): string {
    if (c.type === 'PHYSIQUE') {
      return ((c.prenom?.[0] || '') + (c.nom?.[0] || '')).toUpperCase();
    }
    return (c.raison_sociale || 'CL').substring(0, 2).toUpperCase();
  }

  getDisplayName(c: Client): string {
    if (c.type === 'PHYSIQUE') {
      return `${c.prenom || ''} ${c.nom || ''}`.trim();
    }
    return c.raison_sociale || '—';
  }
}

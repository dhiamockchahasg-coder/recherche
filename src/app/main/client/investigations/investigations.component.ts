import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ComplianceStateService } from '../../../core/services/compliance-state.service';
import { Alert, Client } from '../../../core/data/sanctions-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-investigations',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './investigations.component.html',
  styleUrls: ['./investigations.component.scss']
})
export class InvestigationsComponent implements OnInit {
  alerts$!: Observable<Alert[]>;
  clients: Client[] = [];
  activeFilter: 'ACTIVE' | 'RESOLVED' = 'ACTIVE';

  constructor(
    private stateService: ComplianceStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.alerts$ = this.stateService.alerts$;
    this.clients = this.stateService.getClientsList();
  }

  setFilter(f: 'ACTIVE' | 'RESOLVED') {
    this.activeFilter = f;
  }

  getFilteredAlerts(alerts: Alert[]): Alert[] {
    if (!alerts) return [];
    if (this.activeFilter === 'ACTIVE') {
      return alerts.filter(a => a.status === 'ACTIVE');
    } else {
      return alerts.filter(a => a.status !== 'ACTIVE');
    }
  }

  getClientSiren(clientId: string): string {
    const c = this.clients.find(x => x.id === clientId);
    if (!c) return '—';
    return c.type === 'PHYSIQUE' ? `NIF: ${c.nif || '—'}` : `SIRET: ${c.siret || '—'}`;
  }

  getInitials(name: string): string {
    if (!name) return 'CL';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }
}

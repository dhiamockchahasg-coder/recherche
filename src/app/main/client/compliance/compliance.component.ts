import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ComplianceStateService } from '../../../core/services/compliance-state.service';
import { Alert } from '../../../core/data/sanctions-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-compliance',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './compliance.component.html',
  styleUrl: './compliance.component.scss'
})
export class ComplianceComponent implements OnInit {
  kpis$!: Observable<any>;
  recentAlerts$!: Observable<Alert[]>;
  lastUpdateStr: string = 'Aujourd\'hui';

  constructor(
    private stateService: ComplianceStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.kpis$ = this.stateService.getDashboardKpis();
    this.recentAlerts$ = this.stateService.getRecentAlerts(10);
    this.updateTimestamp();
  }

  updateTimestamp() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    this.lastUpdateStr = `Aujourd'hui à ${hh}h${mm}`;
  }

  getInitials(name: string): string {
    if (!name) return 'CL';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substr(0, 2).toUpperCase();
  }

  getPercentage(val: number, total: number): number {
    if (!total) return 0;
    return Math.round((val / total) * 100);
  }
}

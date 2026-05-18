import { Routes } from '@angular/router';
import { DashboardComponent } from '../../main/client/dashboard/dashboard.component';
import { ComplianceComponent } from '../../main/client/compliance/compliance.component';
import { ReclamationsComponent } from '../../main/client/reclamations/reclamations.component';
import { ClientsComponent } from '../../main/client/clients/clients.component';
import { ClientDetailComponent } from '../../main/client/client-detail/client-detail.component';
import { InvestigationsComponent } from '../../main/client/investigations/investigations.component';
import { InvestigationDetailComponent } from '../../main/client/investigation-detail/investigation-detail.component';

export const ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'compliance', component: ComplianceComponent },
  { path: 'reclamations', component: ReclamationsComponent },
  { path: 'clients', component: ClientsComponent },
  { path: 'clients/:id', component: ClientDetailComponent },
  { path: 'investigations', component: InvestigationsComponent },
  { path: 'investigations/:id', component: InvestigationDetailComponent },
  { path: '**', redirectTo: 'dashboard' }
];

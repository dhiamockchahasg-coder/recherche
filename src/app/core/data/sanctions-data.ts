export interface Gerant {
  nom: string;
  prenom: string;
  date_naissance?: string;
  nationalite?: string;
}

export interface BeneficiaireEffectif {
  nom: string;
  prenom: string;
  pourcentage: number;
  date_naissance?: string;
  nationalite?: string;
}

export interface Client {
  id: string;
  type: 'PHYSIQUE' | 'MORALE';
  nom?: string;
  prenom?: string;
  date_naissance?: string;
  lieu_naissance?: string;
  nationalite?: string;
  raison_sociale?: string;
  siret?: string;
  forme_juridique?: string;
  date_creation?: string;
  gerant?: Gerant;
  beneficiaires_effectifs: BeneficiaireEffectif[];
  email?: string;
  telephone?: string;
  adresse?: string;
  code_postal?: string;
  ville?: string;
  pays?: string;
  nif?: string;
  risk_score: number;
  conformity_score: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'ACTIVE' | 'PENDING_REVIEW' | 'BLOCKED';
  last_scan_at?: string;
  created_at: string;
  updated_at: string;
}

export interface SanctionEntry {
  id: string;
  name: string;
  source: string;
  entity_type: string;
  country?: string;
  reason?: string;
  added_at: string;
}

export interface ScanMatch {
  sanction_id: string;
  sanction_name: string;
  source: string;
  entity_type: string;
  country?: string;
  reason?: string;
  similarity_score: number;
  confidence: 'LOW' | 'MEDIUM' | 'HIGH';
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  target_name: string;
}

export interface Scan {
  id: string;
  client_id: string;
  client_name: string;
  scan_date: string;
  status: 'CLEAN' | 'SUSPICIOUS' | 'MATCH';
  max_similarity_score: number;
  matches_count: number;
  matches: ScanMatch[];
  triggered_by: string;
}

export interface Alert {
  id: string;
  client_id: string;
  client_name: string;
  scan_id: string;
  sanction_id: string;
  sanction_name: string;
  source: string;
  similarity_score: number;
  confidence: 'LOW' | 'MEDIUM' | 'HIGH';
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  reason?: string;
  target_name: string;
  status: 'ACTIVE' | 'RESOLVED' | 'BLOCKED';
  created_at: string;
  resolved_at?: string;
  resolved_by?: string;
  resolution_note?: string;
}

export interface Note {
  id: string;
  client_id: string;
  content: string;
  author: string;
  created_at: string;
}

export interface TimelineEvent {
  status: string;
  note?: string;
  author: string;
  at: string;
}

export interface Reclamation {
  id: string;
  client_id: string;
  client_name: string;
  subject: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: string;
  assigned_to?: string;
  timeline: TimelineEvent[];
  created_at: string;
  updated_at: string;
  closed_at?: string;
}

export const SANCTIONS_SEED: Omit<SanctionEntry, 'id' | 'added_at'>[] = [
  // OFAC
  { name: "Viktor Bout", source: "OFAC", entity_type: "PERSON", country: "RU", reason: "Trafic d'armes" },
  { name: "Joaquin Guzman Loera", source: "OFAC", entity_type: "PERSON", country: "MX", reason: "Trafic de stupéfiants" },
  { name: "Konstantin Malofeev", source: "OFAC", entity_type: "PERSON", country: "RU", reason: "Sanctions Ukraine" },
  { name: "Bashar al-Assad", source: "OFAC", entity_type: "PPE", country: "SY", reason: "Crimes contre l'humanité" },
  { name: "Rosneft Oil Company", source: "OFAC", entity_type: "ORG", country: "RU", reason: "Sanctions sectorielles" },
  { name: "Hassan Nasrallah", source: "OFAC", entity_type: "PERSON", country: "LB", reason: "Terrorisme" },
  { name: "Kim Jong Un", source: "OFAC", entity_type: "PPE", country: "KP", reason: "Sanctions nucléaires" },
  { name: "Iran Revolutionary Guard Corps", source: "OFAC", entity_type: "ORG", country: "IR", reason: "Soutien au terrorisme" },

  // UE
  { name: "Yevgeny Prigozhin", source: "UE", entity_type: "PERSON", country: "RU", reason: "Wagner Group" },
  { name: "Alexander Lukashenko", source: "UE", entity_type: "PPE", country: "BY", reason: "Répression politique" },
  { name: "Wagner Group", source: "UE", entity_type: "ORG", country: "RU", reason: "Activités militaires illégales" },
  { name: "Roman Abramovich", source: "UE", entity_type: "PERSON", country: "RU", reason: "Sanctions Russie" },
  { name: "Belarusian KGB", source: "UE", entity_type: "ORG", country: "BY", reason: "Violations droits humains" },
  { name: "Min Aung Hlaing", source: "UE", entity_type: "PPE", country: "MM", reason: "Coup d'État Myanmar" },

  // ONU
  { name: "Al-Qaida Network", source: "ONU", entity_type: "ORG", country: "XX", reason: "Terrorisme international" },
  { name: "Boko Haram", source: "ONU", entity_type: "ORG", country: "NG", reason: "Terrorisme" },
  { name: "Ayman al-Zawahiri", source: "ONU", entity_type: "PERSON", country: "EG", reason: "Terrorisme" },
  { name: "Islamic State (ISIL)", source: "ONU", entity_type: "ORG", country: "XX", reason: "Terrorisme international" },
  { name: "Taliban Leadership", source: "ONU", entity_type: "ORG", country: "AF", reason: "Sanctions Afghanistan" },

  // TRACFIN
  { name: "Pierre Dubois", source: "TRACFIN", entity_type: "PERSON", country: "FR", reason: "Soupçon blanchiment" },
  { name: "Société Écran SARL", source: "TRACFIN", entity_type: "ORG", country: "FR", reason: "Société écran présumée" },
  { name: "Marc Lefebvre", source: "TRACFIN", entity_type: "PERSON", country: "FR", reason: "Fraude fiscale" },
  { name: "Jean-Claude Martin", source: "TRACFIN", entity_type: "PERSON", country: "FR", reason: "Blanchiment de capitaux" },
  { name: "Atlantique Holdings SAS", source: "TRACFIN", entity_type: "ORG", country: "FR", reason: "Mouvements suspects" },
  { name: "Sophie Bernard", source: "TRACFIN", entity_type: "PERSON", country: "FR", reason: "Financement terrorisme" },

  // PPE
  { name: "Emmanuel Macron", source: "PPE", entity_type: "PPE", country: "FR", reason: "Président de la République française" },
  { name: "Christine Lagarde", source: "PPE", entity_type: "PPE", country: "FR", reason: "Présidente BCE" },
  { name: "Vladimir Poutine", source: "PPE", entity_type: "PPE", country: "RU", reason: "Président Russie" },
  { name: "Xi Jinping", source: "PPE", entity_type: "PPE", country: "CN", reason: "Président Chine" },
  { name: "Olaf Scholz", source: "PPE", entity_type: "PPE", country: "DE", reason: "Chancelier Allemagne" },
  { name: "Bruno Le Maire", source: "PPE", entity_type: "PPE", country: "FR", reason: "Ministre Économie" },
  { name: "Mohammed bin Salman", source: "PPE", entity_type: "PPE", country: "SA", reason: "Prince héritier Arabie Saoudite" },
  { name: "Recep Tayyip Erdogan", source: "PPE", entity_type: "PPE", country: "TR", reason: "Président Turquie" },

  // GEL_AVOIRS
  { name: "Mikhail Fridman", source: "GEL_AVOIRS", entity_type: "PERSON", country: "RU", reason: "Gel des avoirs France" },
  { name: "Alisher Usmanov", source: "GEL_AVOIRS", entity_type: "PERSON", country: "RU", reason: "Gel des avoirs" },
  { name: "Petr Aven", source: "GEL_AVOIRS", entity_type: "PERSON", country: "RU", reason: "Gel des avoirs" },
  { name: "Gennady Timchenko", source: "GEL_AVOIRS", entity_type: "PERSON", country: "RU", reason: "Gel des avoirs" },
  { name: "Oleg Deripaska", source: "GEL_AVOIRS", entity_type: "PERSON", country: "RU", reason: "Gel des avoirs" },

  // GAFI
  { name: "North Korean Trade Office", source: "LISTE_NOIRE", entity_type: "ORG", country: "KP", reason: "Pays haut risque GAFI" },
  { name: "Myanmar Investment Co", source: "LISTE_NOIRE", entity_type: "ORG", country: "MM", reason: "Pays haut risque GAFI" },
  { name: "Cayman Holdings Ltd", source: "LISTE_GRISE", entity_type: "ORG", country: "KY", reason: "Surveillance renforcée GAFI" },

  // FRAUDE
  { name: "Antoine Rousseau", source: "FRAUDE", entity_type: "PERSON", country: "FR", reason: "Usurpation d'identité" },
  { name: "Caroline Petit", source: "FRAUDE", entity_type: "PERSON", country: "FR", reason: "Fraude documentaire" },
  { name: "Lucas Moreau", source: "FRAUDE", entity_type: "PERSON", country: "FR", reason: "Faux documents identité" }
];

export const SAMPLE_CLIENTS_SEED: Omit<Client, 'id' | 'risk_score' | 'conformity_score' | 'risk_level' | 'status' | 'created_at' | 'updated_at'>[] = [
  {
    type: "PHYSIQUE",
    nom: "Dupont",
    prenom: "Jean",
    date_naissance: "1975-04-12",
    lieu_naissance: "Paris",
    nationalite: "Française",
    email: "jean.dupont@example.fr",
    telephone: "+33 6 12 34 56 78",
    adresse: "12 rue de la Paix",
    code_postal: "75002",
    ville: "Paris",
    pays: "France",
    nif: "FR1234567890",
    beneficiaires_effectifs: []
  },
  {
    type: "PHYSIQUE",
    nom: "Martin",
    prenom: "Sophie",
    date_naissance: "1982-09-23",
    lieu_naissance: "Lyon",
    nationalite: "Française",
    email: "sophie.martin@example.fr",
    telephone: "+33 6 98 76 54 32",
    adresse: "45 avenue des Champs",
    code_postal: "69003",
    ville: "Lyon",
    pays: "France",
    nif: "FR9876543210",
    beneficiaires_effectifs: []
  },
  {
    type: "MORALE",
    raison_sociale: "Atlantique Holdings SAS",
    siret: "12345678900015",
    forme_juridique: "SAS",
    date_creation: "2015-03-15",
    email: "contact@atlantique-holdings.fr",
    telephone: "+33 1 45 67 89 00",
    adresse: "100 boulevard Haussmann",
    code_postal: "75008",
    ville: "Paris",
    pays: "France",
    nif: "FR98765432100",
    gerant: {
      nom: "Bernard",
      prenom: "Sophie",
      date_naissance: "1970-06-15",
      nationalite: "Française"
    },
    beneficiaires_effectifs: [
      { nom: "Bernard", prenom: "Sophie", pourcentage: 60, date_naissance: "1970-06-15" },
      { nom: "Lefebvre", prenom: "Marc", pourcentage: 40, date_naissance: "1968-11-22" }
    ]
  },
  {
    type: "MORALE",
    raison_sociale: "Innovation Tech SARL",
    siret: "98765432100025",
    forme_juridique: "SARL",
    date_creation: "2019-07-01",
    email: "info@innovation-tech.fr",
    telephone: "+33 4 78 90 12 34",
    adresse: "8 rue de l'Innovation",
    code_postal: "69002",
    ville: "Lyon",
    pays: "France",
    nif: "FR12398765400",
    gerant: {
      nom: "Garnier",
      prenom: "Thomas",
      date_naissance: "1985-02-10",
      nationalite: "Française"
    },
    beneficiaires_effectifs: [
      { nom: "Garnier", prenom: "Thomas", pourcentage: 100, date_naissance: "1985-02-10" }
    ]
  },
  {
    type: "PHYSIQUE",
    nom: "Bernard",
    prenom: "Sophie",
    date_naissance: "1970-06-15",
    lieu_naissance: "Marseille",
    nationalite: "Française",
    email: "sophie.bernard@example.fr",
    telephone: "+33 6 11 22 33 44",
    adresse: "5 cours Mirabeau",
    code_postal: "13100",
    ville: "Aix-en-Provence",
    pays: "France",
    nif: "FR5566778899",
    beneficiaires_effectifs: []
  }
];

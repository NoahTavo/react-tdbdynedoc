
const categoryDefinitions = [
  {
    name: "Ressources humaines",
    description: "Gestion administrative du personnel et des collaborateurs",
    icon: "users",
    color: "#6366F1",
    folders: ["Contrats de travail", "Dossiers salariés", "Recrutement", "Paie et rémunération", "Congés et absences"]
  },
  {
    name: "Comptabilité",
    description: "Documents comptables, financiers et déclaratifs",
    icon: "calculator",
    color: "#10B981",
    folders: ["Factures clients", "Factures fournisseurs", "Bilans comptables", "Déclarations fiscales", "Journaux comptables"]
  },
  {
    name: "Juridique",
    description: "Contrats, conventions et documents réglementaires",
    icon: "scale",
    color: "#F59E0B",
    folders: ["Contrats commerciaux", "Conventions", "Contentieux", "Propriété intellectuelle", "Conformité"]
  },
  {
    name: "Informatique",
    description: "Systèmes, infrastructures et documentation technique",
    icon: "monitor",
    color: "#3B82F6",
    folders: ["Serveurs", "Réseaux", "Postes de travail", "Applications", "Documentation technique"]
  },
  {
    name: "Direction",
    description: "Pilotage stratégique et décisions de direction",
    icon: "briefcase",
    color: "#8B5CF6",
    folders: ["Comités de direction", "Stratégie", "Rapports annuels", "Décisions internes", "Indicateurs"]
  },
  {
    name: "Commercial",
    description: "Gestion des clients, ventes et partenariats",
    icon: "handshake",
    color: "#EC4899",
    folders: ["Clients", "Prospection", "Devis", "Commandes", "Partenariats"]
  },
  {
    name: "Marketing",
    description: "Communication, campagnes et stratégie marketing",
    icon: "megaphone",
    color: "#F97316",
    folders: ["Campagnes publicitaires", "Identité visuelle", "Réseaux sociaux", "Études de marché", "Supports marketing"]
  },
  {
    name: "Achats",
    description: "Approvisionnement et gestion des fournisseurs",
    icon: "shopping-cart",
    color: "#14B8A6",
    folders: ["Commandes fournisseurs", "Contrats achats", "Consultations", "Appels d'offres", "Référencement"]
  },
  {
    name: "Logistique",
    description: "Transport, stockage et gestion des flux",
    icon: "truck",
    color: "#0EA5E9",
    folders: ["Transport", "Stocks", "Livraisons", "Entrepôts", "Inventaires"]
  },
  {
    name: "Production",
    description: "Documents liés aux opérations de production",
    icon: "factory",
    color: "#64748B",
    folders: ["Ordres de fabrication", "Procédures", "Contrôle qualité", "Maintenance", "Planning production"]
  },
  {
    name: "Qualité",
    description: "Suivi qualité et amélioration continue",
    icon: "badge-check",
    color: "#22C55E",
    folders: ["Audits qualité", "Non-conformités", "Certifications", "Procédures qualité", "Plans d'action"]
  },
  {
    name: "Sécurité",
    description: "Sécurité physique et protection des informations",
    icon: "shield",
    color: "#EF4444",
    folders: ["Politique de sécurité", "Incidents", "Contrôles", "Habilitations", "Plans de prévention"]
  },
  {
    name: "Projets",
    description: "Gestion et suivi des projets de l'entreprise",
    icon: "folder-kanban",
    color: "#A855F7",
    folders: ["Projets en cours", "Projets terminés", "Cahiers des charges", "Plannings", "Comptes rendus"]
  },
  {
    name: "Formation",
    description: "Formation professionnelle et développement des compétences",
    icon: "graduation-cap",
    color: "#06B6D4",
    folders: ["Formations internes", "Formations externes", "Certifications", "Supports pédagogiques", "Évaluations"]
  },
  {
    name: "Communication",
    description: "Communication interne et externe",
    icon: "messages-square",
    color: "#D946EF",
    folders: ["Notes internes", "Communiqués", "Newsletters", "Événements", "Relations presse"]
  },
  {
    name: "Immobilier",
    description: "Gestion des locaux et du patrimoine immobilier",
    icon: "building",
    color: "#78716C",
    folders: ["Baux immobiliers", "Plans des locaux", "Travaux", "Diagnostics", "Maintenance bâtiments"]
  },
  {
    name: "Assurances",
    description: "Contrats et dossiers d'assurance",
    icon: "umbrella",
    color: "#0D9488",
    folders: ["Contrats assurance", "Sinistres", "Garanties", "Déclarations", "Échéances"]
  },
  {
    name: "Fiscalité",
    description: "Obligations fiscales et déclarations",
    icon: "landmark",
    color: "#CA8A04",
    folders: ["TVA", "Impôts", "Taxes", "Déclarations", "Justificatifs fiscaux"]
  },
  {
    name: "Recherche et développement",
    description: "Innovation, recherche et développement technique",
    icon: "flask-conical",
    color: "#7C3AED",
    folders: ["Études techniques", "Prototypes", "Expérimentations", "Brevets", "Résultats de recherche"]
  },
  {
    name: "Support client",
    description: "Assistance et suivi des demandes clients",
    icon: "headset",
    color: "#0284C7",
    folders: ["Tickets clients", "Réclamations", "Demandes support", "Guides utilisateurs", "Satisfaction"]
  },
  {
    name: "Administration",
    description: "Gestion administrative générale",
    icon: "clipboard-list",
    color: "#475569",
    folders: ["Courriers entrants", "Courriers sortants", "Formulaires", "Autorisations", "Documents administratifs"]
  },
  {
    name: "Gestion documentaire",
    description: "Organisation et archivage des documents",
    icon: "files",
    color: "#9333EA",
    folders: ["Archives", "Documents actifs", "Versions", "Référentiels", "Documents à classer"]
  },
  {
    name: "Environnement",
    description: "Gestion environnementale et développement durable",
    icon: "leaf",
    color: "#16A34A",
    folders: ["Déchets", "Énergie", "Conformité environnementale", "Bilans carbone", "Actions durables"]
  },
  {
    name: "Transport",
    description: "Gestion des déplacements et des véhicules",
    icon: "car",
    color: "#2563EB",
    folders: ["Parc automobile", "Cartes carburant", "Entretiens véhicules", "Déplacements", "Assurances véhicules"]
  },
  {
    name: "Recherche",
    description: "Études, analyses et veille documentaire",
    icon: "search",
    color: "#0891B2",
    folders: ["Veille sectorielle", "Études internes", "Analyses", "Sources documentaires", "Publications"]
  },
  {
    name: "Événementiel",
    description: "Organisation des événements professionnels",
    icon: "calendar-days",
    color: "#DB2777",
    folders: ["Séminaires", "Conférences", "Salons professionnels", "Invitations", "Budgets événements"]
  },
  {
    name: "Patrimoine",
    description: "Gestion des équipements et des actifs",
    icon: "package",
    color: "#B45309",
    folders: ["Inventaire matériel", "Équipements", "Licences", "Cessions", "Acquisitions"]
  },
  {
    name: "Banque et trésorerie",
    description: "Suivi des flux financiers et de la trésorerie",
    icon: "wallet",
    color: "#059669",
    folders: ["Relevés bancaires", "Virements", "Prévisions", "Financements", "Rapprochements"]
  },
  {
    name: "Conformité RGPD",
    description: "Protection des données et conformité réglementaire",
    icon: "lock",
    color: "#DC2626",
    folders: ["Registre des traitements", "Consentements", "Demandes RGPD", "Analyses d'impact", "Audits RGPD"]
  },
  {
    name: "Archives historiques",
    description: "Conservation des documents historiques",
    icon: "archive",
    color: "#A16207",
    folders: ["Archives 2022", "Archives 2023", "Archives 2024", "Archives 2025", "Archives 2026"]
  }
];

const statuses = [
  "validated",
  "pending",
  "published",
  "draft",
  "archived",
  "expired",
  "confidential",
  "review"
];

const owners = [
  "Jean Martin",
  "Sophie Bernard",
  "Thomas Petit",
  "Julie Robert",
  "Lucas Moreau",
  "Emma Laurent",
  "Nathan Michel",
  "Camille Garcia",
  "Hugo David",
  "Léa Thomas",
  "Antoine Roux",
  "Sarah Vincent",
  "Maxime Fournier",
  "Chloé Girard",
  "Alexandre Bonnet"
];

const documentTypes = [
  { name: "Rapport", extension: "pdf" },
  { name: "Compte-rendu", extension: "pdf" },
  { name: "Procédure", extension: "docx" },
  { name: "Fiche de suivi", extension: "xlsx" },
  { name: "Document de référence", extension: "pdf" },
  { name: "Formulaire", extension: "docx" },
  { name: "Synthèse", extension: "pdf" },
  { name: "Tableau de bord", extension: "xlsx" },
  { name: "Présentation", extension: "pptx" },
  { name: "Note de service", extension: "docx" }
];

const pad = (value) => String(value).padStart(2, "0");

const formatDate = (date) => {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

const makeDate = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return formatDate(date);
};

const gedData = {
  categories: categoryDefinitions.map((category, categoryIndex) => {
    const folders = category.folders.map((folderName, folderIndex) => {
      const documents = Array.from({ length: 10 }, (_, documentIndex) => {
        const type = documentTypes[
          (categoryIndex + folderIndex + documentIndex) % documentTypes.length
        ];

        const status = statuses[
          (categoryIndex * 3 + folderIndex * 2 + documentIndex) % statuses.length
        ];

        const owner = owners[
          (categoryIndex + folderIndex + documentIndex * 2) % owners.length
        ];

        const createdDaysAgo =
          (categoryIndex * 17 + folderIndex * 11 + documentIndex * 7) % 700;

        const updatedDaysAgo =
          (categoryIndex * 7 + folderIndex * 5 + documentIndex * 3) % 90;

        const createdAt = makeDate(createdDaysAgo);
        const updatedAt = makeDate(updatedDaysAgo);

        const id = `DOC-${pad(categoryIndex + 1)}-${pad(folderIndex + 1)}-${pad(documentIndex + 1)}`;

        const fileName = `${type.name.replaceAll(" ", "_")}_${pad(documentIndex + 1)}.${type.extension}`;

        return {
          id,
          name: `${type.name} - ${folderName} ${documentIndex + 1}`,
          fileName,
          extension: type.extension,
          size: `${(0.2 + ((categoryIndex + folderIndex + documentIndex) % 48) * 0.35).toFixed(2)} MB`,
          status,
          version: `v${1 + ((categoryIndex + documentIndex) % 5)}.${documentIndex % 10}`,
          owner,
          createdAt,
          updatedAt
        };
      });

      return {
        id: `FOLDER-${pad(categoryIndex + 1)}-${pad(folderIndex + 1)}`,
        name: folderName,
        fileCount: documents.length,
        documents
      };
    });

    const allDates = folders.flatMap(folder =>
      folder.documents.map(document => document.updatedAt)
    );

    return {
      id: `CAT-${pad(categoryIndex + 1)}`,
      name: category.name,
      description: category.description,
      icon: category.icon,
      color: category.color,
      folderCount: folders.length,
      fileCount: folders.reduce((total, folder) => total + folder.fileCount, 0),
      updatedAt: allDates.sort().reverse()[0],
      folders
    };
  })
};

export default gedData;

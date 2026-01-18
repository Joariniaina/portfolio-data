import { Brain, Database, BarChart3 } from 'lucide-react';

export const projects = [
  {
    id: 1,
    title: 'Prédiction du Churn Client',
    category: 'Data Science',
    description: 'Modèle ML pour prédire la rétention client avec 92% de précision',
    tech: ['Python', 'XGBoost', 'Flask', 'Docker'],
    impact: '15% réduction du taux de désabonnement',
    icon: Brain
  },
  {
    id: 2,
    title: 'Pipeline ETL Temps Réel',
    category: 'Data Engineering',
    description: 'Architecture de données traitant 1M+ événements/jour',
    tech: ['Apache Spark', 'Kafka', 'AWS', 'Python'],
    impact: '70% amélioration de la latence',
    icon: Database
  },
  {
    id: 3,
    title: 'Dashboard Analytics E-commerce',
    category: 'Data Analysis',
    description: 'Visualisations interactives pour KPIs business critiques',
    tech: ['Power BI', 'SQL', 'DAX', 'Python'],
    impact: '40% gain de temps dans le reporting',
    icon: BarChart3
  },
  {
    id: 4,
    title: 'Système de Recommandation',
    category: 'Data Science',
    description: 'Algorithme de recommandation personnalisée basé sur le comportement',
    tech: ['Python', 'TensorFlow', 'Redis', 'FastAPI'],
    impact: '25% augmentation de l\'engagement',
    icon: Brain
  }
];
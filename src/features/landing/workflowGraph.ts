export type WorkflowNode = {
  id: 'submit' | 'validate' | 'review' | 'verify';
  label: string;
  system: string;
  route: string;
};

export type WorkflowEdge = {
  from: WorkflowNode['id'];
  to: WorkflowNode['id'];
  label: string;
};

export const workflowNodes: WorkflowNode[] = [
  { id: 'submit', label: 'Submit batch', system: 'Import UI → ingestion API', route: '/admin/bulk-upload' },
  { id: 'validate', label: 'Validate records', system: 'Rules and capacity checks', route: '/admin/data-validation' },
  { id: 'review', label: 'Review conflicts', system: 'Human duplicate review', route: '/admin/duplicates' },
  { id: 'verify', label: 'Issue verification', system: 'Consent-scoped signed claims', route: '/verify/:token' },
];

export const workflowEdges: WorkflowEdge[] = [
  { from: 'submit', to: 'validate', label: 'parse and preflight' },
  { from: 'validate', to: 'review', label: 'route conflicts for review' },
  { from: 'review', to: 'verify', label: 'authorize eligible records' },
];

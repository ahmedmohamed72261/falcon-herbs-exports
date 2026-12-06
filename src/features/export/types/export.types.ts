export interface TraceabilityStage {
  step: string;
  title: string;
  description: string;
}

export interface ExportContainerSpec {
  type: string;
  capacityHerbs: string;
  capacitySeeds: string;
  packaging: string;
}

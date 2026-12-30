export type CatalogRow = {id:string; category:string; use:string; proofFrame:number; source:string; durationFrames:number};
export type CatalogPlan = {fps:number; durationFrames:number; shots:{label:string; compositionId:string;start:number;end:number;proofFrame:number}[]; captions:[]; sounds:[]};
export function searchCatalog(catalog: readonly CatalogRow[], query?:string, category?:string):CatalogRow[];
export function buildPlan(catalog: readonly CatalogRow[], ids: readonly string[]):CatalogPlan;

export interface Lead {
  id: string;
  score: number;
  status: "Hot" | "Warm";
  sector: string;
  projectName: string;
  company: string;
  location: string;
  budget: string;
  timeline: string;
  whyNow: string;
}

export const sampleLeads: Lead[] = [
  {
    id: "1",
    score: 92,
    status: "Hot",
    sector: "Mining",
    projectName: "West Coast Silver - Elizabeth Hill Phase 2 Drilling",
    company: "West Coast Silver",
    location: "Pilbara, WA",
    budget: "$15-25M",
    timeline: "Active Now - Mobilisation October 2025",
    whyNow: "Fresh award to Wallis Drilling + mobilisation starting—site air likely needed; target drilling contractor ops manager."
  },
  {
    id: "2",
    score: 88,
    status: "Hot",
    sector: "Oil & Gas",
    projectName: "Pluto Train 1 / Scarborough Modifications",
    company: "Woodside Energy",
    location: "Karratha, WA",
    budget: "$200-350M",
    timeline: "Ongoing work packages - Q4 2025",
    whyNow: "Ongoing work packages; civil/mech scopes often require temporary air. Engage Tier-2s bidding packages."
  },
  {
    id: "3",
    score: 85,
    status: "Hot",
    sector: "Mining",
    projectName: "Rio Tinto - West Angelas Sustaining",
    company: "Rio Tinto (Robe River JV)",
    location: "Pilbara, WA",
    budget: "$733M",
    timeline: "Construction active - October 2025",
    whyNow: "New capex → sustaining and brownfield works kick off; engage EPCs & shutdown providers. Target Rio Tinto vendor managers & key contractors."
  },
  {
    id: "4",
    score: 78,
    status: "Warm",
    sector: "Mining",
    projectName: "Monadelphous - BHP & Fortescue Contracts",
    company: "Monadelphous",
    location: "Multiple sites, WA",
    budget: "$220M",
    timeline: "Fresh construction scopes - Q4 2025",
    whyNow: "Fresh construction scopes in WA → subs and site services mobilising. Target Monadelphous package managers."
  }
];

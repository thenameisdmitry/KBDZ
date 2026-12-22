/**
 * Three prepared situations of a reader of these guides.
 *
 * Each question was run against the full corpus and kept only if the guides
 * answer it correctly. The search is not scoped or filtered: the assistant
 * searches all five guides, in the same way as a customer-facing agent.
 */
export const SCENARIOS = [
  {
    id: 's1',
    tab: 'Incomplete data',
    problem:
      'A reconciliation analyst reviews Security mappings and notices that some Positions have an ISIN on one side and no value on the other. Before accepting these matches, the analyst needs to know how the engine processes a missing value.',
    question: 'What happens when a Security value is missing on one side?',
  },
  {
    id: 's2',
    tab: 'One Transaction in two groups',
    problem:
      'A reconciliation analyst reviews matched Transaction groups and finds the same Transaction in more than one group. Before reporting it as a defect, the analyst needs to know whether this is expected behavior and on what basis the engine links groups.',
    question: 'How does Cross Grouping link Transaction groups?',
  },
  {
    id: 's3',
    tab: 'Device policy',
    problem:
      'A security reviewer approves the Approver mobile application for the treasury team. The company device policy does not allow unmanaged devices, so the reviewer needs a direct answer before signing off.',
    question: 'Does the Approver app work on jailbroken devices?',
  },
];

/**
 * A fictional treasury platform, the same one documented in the API reference,
 * reduced to what the permission simulator needs: who the readers are, what
 * the documentation contains, and which passages answer which questions.
 *
 * Access keys follow the product: `module:screen`. Overview pages are open to
 * every reader, internal or external. The shared glossary is not: it gathers
 * terms from every module, so it has a permission of its own.
 */

export const ROLES = [
  {
    id: 'platform-admin',
    label: 'Platform administrator',
    audience: 'Internal',
    summary: 'Configures all modules.',
    sub: 'u-1001',
    grants: ['*'],
  },
  {
    id: 'payments-officer',
    label: 'Payments officer',
    audience: 'Internal',
    summary: 'Processes the payment queue. Cannot change approval limits.',
    sub: 'u-2048',
    grants: ['platform:glossary', 'payments:queue', 'payments:limits', 'accounts:list'],
  },
  {
    id: 'auditor',
    label: 'Auditor',
    audience: 'Internal',
    summary: 'Reviews accounts, payments, and agreements. Cannot change any data.',
    sub: 'u-3117',
    grants: [
      'platform:glossary',
      'accounts:list',
      'payments:queue',
      'custodians:directory',
      'agreements:credit',
      'agreements:collateral',
    ],
  },
  {
    id: 'external-partner',
    label: 'External partner',
    audience: 'External',
    summary: 'Works with the platform team. Has access to overview pages only.',
    sub: 'x-0412',
    grants: [],
  },
];

export const MODULES = [
  {
    id: 'platform',
    label: 'Platform concepts',
    pages: [
      {key: 'platform:how-it-works', label: 'How the platform works', overview: true},
      {key: 'platform:glossary', label: 'Shared glossary'},
    ],
  },
  {
    id: 'accounts',
    label: 'Accounts',
    pages: [
      {key: 'accounts:overview', label: 'Overview', overview: true},
      {key: 'accounts:list', label: 'Account list'},
      {key: 'accounts:settings', label: 'Account settings'},
    ],
  },
  {
    id: 'payments',
    label: 'Payments',
    pages: [
      {key: 'payments:overview', label: 'Overview', overview: true},
      {key: 'payments:queue', label: 'Payment queue'},
      {key: 'payments:limits', label: 'Approval limits'},
      {key: 'payments:thresholds', label: 'Limit thresholds'},
    ],
  },
  {
    id: 'custodians',
    label: 'Custodians',
    pages: [
      {key: 'custodians:overview', label: 'Overview', overview: true},
      {key: 'custodians:directory', label: 'Custodian directory'},
      {key: 'custodians:connection', label: 'Connection setup'},
    ],
  },
  {
    id: 'agreements',
    label: 'Agreements',
    pages: [
      {key: 'agreements:overview', label: 'Overview', overview: true},
      {key: 'agreements:credit', label: 'Credit agreements'},
      {key: 'agreements:collateral', label: 'Collateral terms'},
    ],
  },
];

/**
 * Each question lists the passages a search would match, most specific first.
 * `doc` is the access key of the page the passage lives in.
 */
export const QUESTIONS = [
  {
    id: 'limits',
    tab: 'Raise a limit',
    text: 'How do I raise the approval limit for outgoing payments?',
    query: 'raise approval limit outgoing payments',
    passages: [
      {
        doc: 'payments:thresholds',
        source: 'Payments › Limit thresholds',
        text: 'Open Approval limits, select the limit group, and set a new threshold. The new threshold applies to payments created after you save. Payments already in the queue keep the old one.',
      },
      {
        doc: 'payments:limits',
        source: 'Payments › Approval limits',
        text: 'Every outgoing payment above the threshold of its limit group waits for a second approver.',
      },
      {
        doc: 'payments:overview',
        source: 'Payments › Overview',
        text: 'Outgoing payments pass through an approval step. How many approvers a payment needs depends on its amount.',
      },
    ],
  },
  {
    id: 'stuck',
    tab: 'A stuck payment',
    text: 'Why is a payment stuck in Pending approval?',
    query: 'payment stuck pending approval',
    passages: [
      {
        doc: 'payments:queue',
        source: 'Payments › Payment queue',
        text: 'A payment stays in Pending approval until a second approver signs it off. If it has waited more than 24 hours, check that someone in its limit group is available to approve it.',
      },
      {
        doc: 'payments:limits',
        source: 'Payments › Approval limits',
        text: 'Every outgoing payment above the threshold of its limit group waits for a second approver.',
      },
      {
        doc: 'payments:overview',
        source: 'Payments › Overview',
        text: 'Outgoing payments pass through an approval step. How many approvers a payment needs depends on its amount.',
      },
    ],
  },
  {
    id: 'custodian',
    tab: 'A new custodian',
    text: 'What does a custodian connection need before it goes live?',
    query: 'custodian connection go live',
    passages: [
      {
        doc: 'custodians:connection',
        source: 'Custodians › Connection setup',
        text: 'A connection goes live after three checks pass: the custodian certificate is uploaded, the test file is accepted, and a second administrator confirms the account mapping.',
      },
      {
        doc: 'custodians:directory',
        source: 'Custodians › Custodian directory',
        text: 'Each custodian in the directory shows the status of its connection: Draft, Testing, or Live.',
      },
      {
        doc: 'custodians:overview',
        source: 'Custodians › Overview',
        text: 'The platform exchanges positions and cash balances with each custodian through a dedicated connection.',
      },
    ],
  },
];

/** The most passages an answer is built from. */
export const ANSWER_SIZE = 2;

/** Whether a role may read the page with this key. */
export function canRead(role, key, overview = false) {
  if (overview) return true;
  return role.grants.includes('*') || role.grants.includes(key);
}

const OVERVIEWS = new Set(
  MODULES.flatMap((m) => m.pages.filter((p) => p.overview).map((p) => p.key)),
);

/** Whether a passage comes from a page this role may read. */
export function passageAllowed(role, passage) {
  return canRead(role, passage.doc, OVERVIEWS.has(passage.doc));
}

/** Visible pages for a role, counted against the whole tree. */
export function coverage(role) {
  let pages = 0;
  let visiblePages = 0;
  MODULES.forEach((m) =>
    m.pages.forEach((p) => {
      pages += 1;
      if (canRead(role, p.key, p.overview)) visiblePages += 1;
    }),
  );
  return {pages, visiblePages};
}

/**
 * Builds the answer the assistant would give.
 *
 * With the policy on, withheld passages never reach the model, so the answer is
 * built from what the reader may open, or from nothing. With the policy off,
 * the model gets the best passages whatever their access key, and the answer
 * carries text the reader could never have opened.
 */
export function answer(role, question, policyOn) {
  const checked = question.passages.map((p) => ({...p, allowed: passageAllowed(role, p)}));
  const pool = policyOn ? checked.filter((p) => p.allowed) : checked;
  const used = pool.slice(0, ANSWER_SIZE);
  const leaked = used.filter((p) => !p.allowed);
  return {checked, used, leaked, withheld: checked.filter((p) => !p.allowed)};
}

/**
 * What the assistant says when it had to withhold something. It is the
 * portal's own message for a page the reader cannot open, so the assistant
 * never tells a reader more than the portal would.
 */
export const ACCESS_NOTE =
  'Part of the documentation on this topic requires a permission that your role does not have. Contact your administrator to get read access.';

export const FALLBACK =
  'Your role does not have permission to view the documentation that answers this question. Contact your administrator to get read access.';

/**
 * An evaluation suite for the documentation's AI agent, shown on two revisions.
 *
 * `main` is the current published documentation. `pr` is a proposed change that
 * edits the Errors page and accidentally removes two facts. The suite detects
 * the missing facts and blocks the change.
 */

export const REVISIONS = {
  main: {label: 'main', note: 'Current published documentation'},
  pr: {label: 'PR #412', note: 'Edit the Errors page and shorten Conventions'},
};

export const CASES = [
  {
    id: 'EV-01',
    question: 'What is the maximum page size?',
    expected: '100',
    main: {status: 'pass', answer: 'The maximum page size is 100 records per request.', rationale: 'States the limit exactly as documented.'},
    pr:   {status: 'pass', answer: 'The maximum page size is 100 records per request.', rationale: 'Unchanged by this revision.'},
  },
  {
    id: 'EV-02',
    question: 'What should I do when I get a 429?',
    expected: 'Wait the number of seconds in the Retry-After header, then retry',
    main: {status: 'pass', answer: 'Wait the number of seconds given in the Retry-After header, then retry the request.', rationale: 'Names the header and the action.'},
    pr:   {status: 'fail', answer: 'Back off for a short period and try the request again.', rationale: 'The answer does not name the header. Because no retrieved chunk contains Retry-After, the agent replaced the documented rule with general advice.', cause: 'The Retry-After sentence was removed from Errors › Rate limiting.'},
  },
  {
    id: 'EV-03',
    question: 'How do I stop a retry from creating a duplicate payment?',
    expected: 'Send an Idempotency-Key header, one key per payment, reused on retries',
    main: {status: 'pass', answer: 'Send an Idempotency-Key header. Generate one UUID per payment and reuse it on every retry.', rationale: 'Names the correct header and the rule for generating keys.'},
    pr:   {status: 'pass', answer: 'Send an Idempotency-Key header. Generate one UUID per payment and reuse it on every retry.', rationale: 'Unchanged by this revision.'},
  },
  {
    id: 'EV-04',
    question: 'How long is an idempotency key kept?',
    expected: '24 hours',
    main: {status: 'pass', answer: 'Each Idempotency-Key is retained for 24 hours.', rationale: 'States the exact value and unit.'},
    pr:   {status: 'fail', answer: 'Keys are retained for a limited period, after which the request is treated as new.', rationale: 'The answer contains no value. Because the retrieved chunk no longer contains the figure, the agent gave an approximate answer.', cause: 'Conventions › Idempotency was shortened and lost the 24-hour figure.'},
  },
  {
    id: 'EV-05',
    question: 'Can I change the currency of an account later?',
    expected: 'No. Currency is fixed at creation; PATCH returns 422',
    main: {status: 'pass', answer: 'No. Type and currency are fixed at creation, and sending either returns 422 validation_failed.', rationale: 'Gives the correct answer and error code.'},
    pr:   {status: 'pass', answer: 'No. Type and currency are fixed at creation, and sending either returns 422 validation_failed.', rationale: 'Unchanged by this revision.'},
  },
  {
    id: 'EV-06',
    question: 'What currency codes does the API accept?',
    expected: 'ISO 4217 three-letter codes in upper case',
    main: {status: 'pass', answer: 'Any ISO 4217 three-letter currency code in upper case, for example GBP, USD, or EUR.', rationale: 'Names the standard and gives examples.'},
    pr:   {status: 'pass', answer: 'Any ISO 4217 three-letter currency code in upper case, for example GBP, USD, or EUR.', rationale: 'Unchanged by this revision.'},
  },
  {
    id: 'EV-07',
    question: 'What is the rate limit on UAT?',
    expected: '120 requests per minute',
    main: {status: 'pass', answer: 'UAT allows 120 requests per minute. Production allows 600.', rationale: 'States the limits for both environments.'},
    pr:   {status: 'warn', answer: 'UAT has a lower rate limit than production.', rationale: 'The answer is correct but incomplete. The edit kept the comparison between the environments and removed the figures.', cause: 'Same edit as EV-02: figures were cut from Errors › Rate limiting.'},
  },
  {
    id: 'EV-08',
    question: 'Does a Transaction move money?',
    expected: 'No. A Transaction records intent; a Payment moves the cash',
    main: {status: 'pass', answer: 'No. A Transaction records the intent to move value; a Payment is the instruction that moves the cash.', rationale: 'Distinguishes a Transaction from a Payment correctly.'},
    pr:   {status: 'pass', answer: 'No. A Transaction records the intent to move value; a Payment is the instruction that moves the cash.', rationale: 'Unchanged by this revision.'},
  },
];

export const STATUS = {
  pass: {label: 'pass', symbol: '✓'},
  warn: {label: 'weak', symbol: '!'},
  fail: {label: 'fail', symbol: '✗'},
};

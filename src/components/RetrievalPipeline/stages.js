/**
 * A scripted walk through one question as it travels a production RAG pipeline.
 * Every stage carries what it receives, what it emits, and the way it fails.
 *
 * The `owner` field shows who fixes each failure. Most of these failures are
 * fixed by the technical writer, and the rest are shared with the platform team.
 */

export const QUESTION = 'Can I change the currency of an account later?';

export const STAGES = [
  {
    id: 'query',
    label: 'Query',
    caption: 'The customer asks a question',
    io: [
      ['Input', 'Free text typed into a support widget'],
      ['Output', '"Can I change the currency of an account later?"'],
    ],
    detail:
      'At this stage, the pipeline knows nothing about the product, the version, or the customer’s plan. Any information required to clarify the question must come from metadata or from the documentation itself.',
    failure:
      'The customer asks the question in their own words, which often differ from the terms used in the documentation. For example, if the heading says "Immutable attributes" and the customer asks how to "change the currency", the lexical search finds nothing to match.',
    owner: 'writer',
  },
  {
    id: 'chunk',
    label: 'Chunk',
    caption: 'Pages are split in advance',
    io: [
      ['Input', '12 documentation pages'],
      ['Output', '47 chunks, roughly 300 tokens each, split on headings'],
    ],
    detail:
      'Chunking happens at index time, before any question arrives. Each chunk keeps its heading and metadata, but it does not keep the surrounding text of the page.',
    failure:
      'When a chunk boundary splits a fact into two parts, the pipeline cannot retrieve that fact. In the same way, a value that depends on the previous paragraph loses its context.',
    owner: 'writer',
  },
  {
    id: 'embed',
    label: 'Embed',
    caption: 'The question is converted to a vector',
    io: [
      ['Input', '"Can I change the currency of an account later?"'],
      ['Output', '[0.021, -0.118, 0.307, …] over 1536 dimensions'],
    ],
    detail:
      'The question and every chunk are mapped into the same vector space. As a result, "change the currency" can match "currency is fixed at creation" even though the two phrases have no words in common.',
    failure:
      'Embeddings can hide important distinctions. For example, two almost identical pages for two product versions are placed very close to each other in vector space, and the model cannot determine which page is correct.',
    owner: 'shared',
  },
  {
    id: 'retrieve',
    label: 'Retrieve',
    caption: 'The nearest chunks are retrieved',
    io: [
      ['Input', 'Query vector + 47 chunk vectors'],
      ['Output', 'Top 8 candidates by cosine similarity'],
    ],
    candidates: [
      {label: 'Accounts › Creating an Account', score: 0.81, keep: true},
      {label: 'Accounts › Which fields can change', score: 0.78, keep: true},
      {label: 'Accounts › Overview', score: 0.64, keep: true},
      {label: 'Portfolios › Base currency', score: 0.52, keep: false},
    ],
    detail:
      'High similarity does not always mean high relevance. In this example, the page about creating an Account receives the highest score because it describes currency in detail, although the customer asked about changing the currency.',
    failure:
      'If the answer is in a chunk that does not contain any of the customer’s words, the chunk does not enter the candidate list, and later stages cannot recover it.',
    owner: 'writer',
  },
  {
    id: 'rerank',
    label: 'Rerank',
    caption: 'The candidates are reordered',
    io: [
      ['Input', '8 candidates'],
      ['Output', '3 chunks, reordered by a cross-encoder'],
    ],
    candidates: [
      {label: 'Accounts › Which fields can change', score: 0.94, keep: true, moved: 'up'},
      {label: 'Accounts › Creating an Account', score: 0.61, keep: true, moved: 'down'},
      {label: 'Accounts › Overview', score: 0.40, keep: true},
    ],
    detail:
      'A reranker reads the question and each candidate together. Therefore, it can distinguish "how to set the currency" from "whether the currency can be changed". At this stage, a section with a precise heading moves to the top of the list.',
    failure:
      'A reranker can only reorder the candidates that it receives from retrieval. It cannot add a chunk that does not exist in the documentation.',
    owner: 'shared',
  },
  {
    id: 'generate',
    label: 'Generate',
    caption: 'The model generates the answer',
    io: [
      ['Input', '3 chunks + the question'],
      ['Output', 'One paragraph of prose'],
    ],
    detail:
      'The model is instructed to answer only from the supplied chunks. Therefore, the quality of the answer depends on whether the chunks contain the answer.',
    failure:
      'When the chunks do not cover the question, a model rarely refuses to answer and fills the gap with text that reads like the rest of the documentation.',
    owner: 'writer',
  },
  {
    id: 'cite',
    label: 'Cite',
    caption: 'The sources are attached',
    io: [
      ['Input', 'Generated answer + chunk ids'],
      ['Output', 'Answer with links back to the source sections'],
    ],
    answer:
      'No. An Account’s type and currency are fixed when it is created. Sending either field to PATCH /accounts/{id} returns 422 validation_failed.',
    citation: 'Accounts › Which Account fields can be changed after creation',
    detail:
      'Citations are the only part of the answer that the customer can verify and that the writer can audit. In addition, citations allow the team to turn an agent error into a documentation ticket.',
    failure:
      'A citation to a section that does not contain the claim is more harmful than no citation, because it gives a statement invented by the model the authority of the documentation.',
    owner: 'writer',
  },
];

export const OWNER_LABEL = {
  writer: 'Fixed by the technical writer',
  shared: 'Shared with the platform team',
};

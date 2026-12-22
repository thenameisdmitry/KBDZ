import React from 'react';
import styles from './styles.module.css';

const WORDS_PER_MINUTE = 230;

function groupThousands(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * The context block at the top of a case: who it was for, what it had to do,
 * and how long it takes to read.
 *
 * `words` is not written by hand. The remark plugin in src/remark/word-count.js
 * counts the prose of the page at build time and passes it in, so the figure
 * cannot drift from the text.
 */
export default function CaseHeader({items = [], words}) {
  const count = Number(words) || 0;
  const minutes = Math.max(1, Math.round(count / WORDS_PER_MINUTE));

  return (
    <div className={styles.header}>
      {count > 0 && (
        <p className={styles.meta} data-md-skip>
          <span>{minutes} min read</span>
          <span className={styles.dot} aria-hidden="true">·</span>
          <span>{groupThousands(count)} words</span>
        </p>
      )}
      <dl className={styles.grid}>
        {items.map(({label, value}) => (
          <div key={label} className={styles.item}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

import React from 'react';
import styles from './styles.module.css';

/**
 * "My decisions": a short note under the case header about how the guide was made.
 * It says what existed before the guide and which decisions I made about its
 * structure, each with its reason. The text is written in MDX between the tags.
 *
 * The id gives the assistant corpus an anchor to link to: build-rag-corpus.mjs
 * turns this block into a "My decisions" section.
 */
export default function MyDecisions({children}) {
  return (
    <section id="my-decisions" className={styles.box}>
      <p className={styles.title}><strong>My decisions</strong></p>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

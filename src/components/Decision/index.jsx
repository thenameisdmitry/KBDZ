import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const STATUS = {
  Accepted: styles.accepted,
  Open: styles.open,
  Superseded: styles.superseded,
};

/**
 * One architecture decision record.
 *
 * The decision is always visible, so a reader skimming the page gets every
 * outcome. The reasoning sits in a native <details> element: collapsed by
 * default, but present in the HTML, so search and AI crawlers still read it.
 */
export default function Decision({status = 'Accepted', decision, children}) {
  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={clsx(styles.status, STATUS[status])} data-md-text={`Status: ${status}`}>
          {status}
        </span>
      </div>
      <p className={styles.decision}>{decision}</p>
      <details className={styles.why}>
        <summary className={styles.summary}>Decision details</summary>
        <div className={styles.body}>{children}</div>
      </details>
    </div>
  );
}

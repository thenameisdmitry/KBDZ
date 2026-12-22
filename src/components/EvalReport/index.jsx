import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const STATUS = {
  pass: {label: 'Pass', cls: styles.pass},
  fail: {label: 'Fail', cls: styles.fail},
  'known-failure': {label: 'Known failure', cls: styles.known},
  'unexpected-pass': {label: 'Passes now', cls: styles.pass},
};

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'});
}

/**
 * The latest run of the eval suite, read from the report that the deploy
 * workflow publishes with the site. The panel contains no manually written
 * results. If the suite fails, the failure appears here.
 */
// What the Markdown copy of the page says in place of the panel.
const NOTE = 'Eval Report: the latest run of the eval suite from the evals folder. The report is read from evals/report.json at the root of this website.';

export default function EvalReport() {
  const url = useBaseUrl('/evals/report.json');
  const [report, setReport] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setReport)
      .catch(() => setMissing(true));
  }, [url]);

  if (missing) {
    return (
      <div className={styles.root} data-md-note={NOTE}>
        <p className={styles.empty}>
          No report in this build. Run <code>npm run build</code> and then{' '}
          <code>npm run evals</code> to produce one.
        </p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className={styles.root} data-md-note={NOTE}>
        <p className={styles.empty}>Loading the latest run…</p>
      </div>
    );
  }

  const {totals} = report;
  const commit = report.commit ? report.commit.slice(0, 7) : null;

  return (
    <div className={styles.root} data-md-note={NOTE}>
      <div className={styles.head}>
        <span className={styles.label}>Latest run</span>
        <span className={styles.meta}>
          {formatDate(report.generated_at)}
          {commit && (
            <>
              {' · '}
              <a href={`https://github.com/thenameisdmitry/KBDZ/commit/${report.commit}`}>{commit}</a>
            </>
          )}
          {' · '}top {report.top_k} passages
        </span>
      </div>
      <p className={styles.totals}>
        <b>{totals.pass}</b> of {totals.cases} passing
        {totals.fail > 0 && <span className={styles.failText}> · {totals.fail} failing</span>}
        {totals.known_failure > 0 && <span> · {totals.known_failure} known failure</span>}
      </p>
      {report.suites.map((suite) => (
        <div key={suite.file} className={styles.suite}>
          <span className={styles.file}>{suite.file}</span>
          <table className={styles.table}>
            <tbody>
              {suite.cases.map((c) => {
                const s = STATUS[c.status];
                return (
                  <tr key={c.id}>
                    <td className={styles.id}>{c.id}</td>
                    <td>
                      {c.question}
                      {c.status === 'fail' && <div className={styles.problem}>{c.problems.join('; ')}</div>}
                    </td>
                    <td>
                      <span className={clsx(styles.badge, s.cls)}>{s.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

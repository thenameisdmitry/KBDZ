import React, {useMemo, useState} from 'react';
import clsx from 'clsx';
import {ROLES, MODULES, QUESTIONS, FALLBACK, ACCESS_NOTE, canRead, coverage, answer} from './model';
import styles from './styles.module.css';

const TOKEN_EXP = 1798761600;

function Token({role}) {
  const payload = JSON.stringify(
    {sub: role.sub, aud: 'docs', roles: [role.id], exp: TOKEN_EXP},
    null,
    2,
  );
  let grants;
  if (role.grants.includes('*')) grants = ['all modules and screens'];
  else if (role.grants.length === 0) grants = ['overview pages only'];
  else grants = role.grants;

  return (
    <div className={styles.panel}>
      <span className={styles.label}>Token issued by the backend</span>
      <pre className={styles.token}>{payload}</pre>
      <span className={styles.label}>Access rights resolved for this role</span>
      <ul className={styles.grants}>
        {grants.map((g) => (
          <li key={g} className={styles.grant}>{g}</li>
        ))}
      </ul>
    </div>
  );
}

function Tree({role, authorView}) {
  const {pages, visiblePages} = coverage(role);

  return (
    <div className={styles.panel}>
      <span className={styles.label}>
        {authorView ? 'All pages and their access keys' : 'Pages available to this role'}
      </span>
      <p className={styles.count}>
        {visiblePages} of {pages} pages
      </p>
      <ul className={styles.tree}>
        {MODULES.map((m) => {
          const openPages = m.pages.filter((p) => canRead(role, p.key, p.overview));
          if (!authorView && openPages.length === 0) return null;
          return (
            <li key={m.id} className={styles.module}>
              <span className={styles.moduleName}>{m.label}</span>
              <ul>
                {m.pages.map((p) => {
                  const open = canRead(role, p.key, p.overview);
                  if (!authorView && !open) return null;
                  return (
                    <li key={p.key} className={clsx(styles.page, !open && styles.locked)}>
                      <span>{p.label}</span>
                      {p.overview && <span className={styles.tag}>everyone</span>}
                      {!open && <span className={styles.need}>needs {p.key}</span>}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Ask({role, question, policyOn}) {
  const {checked, used, leaked, withheld} = useMemo(
    () => answer(role, question, policyOn),
    [role, question, policyOn],
  );

  let verdict;
  if (leaked.length > 0) {
    verdict = {
      text: `Leak: ${leaked.length} passage${leaked.length > 1 ? 's' : ''} not available to this role`,
      cls: styles.verdictBad,
    };
  } else if (used.length === 0) {
    verdict = {text: 'No available page answers this question', cls: styles.verdictWarn};
  } else {
    verdict = {
      text: `Based on ${used.length} available passage${used.length > 1 ? 's' : ''}`,
      cls: styles.verdictGood,
    };
  }

  return (
    <>
      <div className={styles.trace} aria-label="MCP tool call">
        <div><span className={styles.arrow}>→</span> tools/call <b>search_docs</b></div>
        <div className={styles.indent}>query: "{question.query}"</div>
        <div className={styles.indent}>token: roles = [{role.id}]</div>
        <div><span className={styles.arrow}>←</span> {checked.length} passages matched</div>
        {checked.map((p) => {
          let mark;
          let note = '';
          if (p.allowed) mark = <span className={styles.ok}>✓</span>;
          else if (policyOn) {
            mark = <span className={styles.no}>✕</span>;
            note = `withheld, needs ${p.doc}`;
          } else {
            mark = <span className={styles.bad}>!</span>;
            note = 'passed without an access check';
          }
          return (
            <div key={p.source} className={styles.indent}>
              {mark} {p.source}
              {note && <span className={styles.traceNote}> · {note}</span>}
            </div>
          );
        })}
      </div>

      <div className={styles.answer}>
        <div className={styles.answerHead}>
          <span className={styles.label}>Assistant's answer</span>
          <span className={clsx(styles.verdict, verdict.cls)}>{verdict.text}</span>
        </div>
        {used.length === 0 ? (
          <p className={styles.answerText}>{FALLBACK}</p>
        ) : (
          <p className={styles.answerText}>
            {used.map((p) => (
              <span key={p.source} className={clsx(!p.allowed && styles.leakText)}>
                {p.text}{' '}
              </span>
            ))}
            {policyOn && withheld.length > 0 && (
              <span className={styles.accessNote}>{ACCESS_NOTE}</span>
            )}
          </p>
        )}
        {used.length > 0 && (
          <p className={styles.sources}>
            Sources:{' '}
            {used.map((p, i) => (
              <span key={p.source} className={clsx(!p.allowed && styles.leakSource)}>
                {i > 0 && ' · '}
                {p.source}
              </span>
            ))}
          </p>
        )}
        {policyOn && withheld.length > 0 && (
          <p className={styles.footnote}>
            The assistant reports missing access with the same message that the portal shows
            for a restricted page. It does not name, quote, or summarize the withheld
            content.
          </p>
        )}
      </div>
    </>
  );
}

// What the Markdown copy of the page says in place of the simulator.
const NOTE = 'Access Simulator: select a reader role, check which of the 15 documentation pages its token opens, and ask a question through MCP with the access policy switched on or off.';

export default function PermissionSimulator() {
  const [roleId, setRoleId] = useState(ROLES[1].id);
  const [questionId, setQuestionId] = useState(QUESTIONS[0].id);
  const [policyOn, setPolicyOn] = useState(true);
  const [authorView, setAuthorView] = useState(false);

  const role = ROLES.find((r) => r.id === roleId);
  const question = QUESTIONS.find((q) => q.id === questionId);

  return (
    <div className={styles.root} data-md-note={NOTE}>
      <div className={styles.step}>
        <span className={styles.stepNo}>1</span>
        <span className={styles.stepTitle}>Select a role</span>
      </div>
      <div className={styles.roles} role="group" aria-label="Reader">
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === roleId}
            className={clsx(styles.role, r.id === roleId && styles.roleActive)}
            onClick={() => setRoleId(r.id)}
          >
            <span className={styles.roleName}>{r.label}</span>
            <span className={styles.roleAudience}>{r.audience}</span>
            <span className={styles.roleSummary}>{r.summary}</span>
          </button>
        ))}
      </div>

      <div className={styles.step}>
        <span className={styles.stepNo}>2</span>
        <span className={styles.stepTitle}>Check the available pages</span>
        <span className={styles.switch} role="group" aria-label="Tree view">
          <button
            type="button"
            aria-pressed={!authorView}
            className={clsx(styles.switchBtn, !authorView && styles.switchOn)}
            onClick={() => setAuthorView(false)}
          >
            Reader view
          </button>
          <button
            type="button"
            aria-pressed={authorView}
            className={clsx(styles.switchBtn, authorView && styles.switchOn)}
            onClick={() => setAuthorView(true)}
          >
            Author view
          </button>
        </span>
      </div>
      <div className={styles.columns}>
        <Token role={role} />
        <Tree role={role} authorView={authorView} />
      </div>

      <div className={styles.step}>
        <span className={styles.stepNo}>3</span>
        <span className={styles.stepTitle}>Ask a question through MCP</span>
        <span className={styles.switch} role="group" aria-label="Access policy">
          <button
            type="button"
            aria-pressed={policyOn}
            className={clsx(styles.switchBtn, policyOn && styles.switchOn)}
            onClick={() => setPolicyOn(true)}
          >
            Policy on
          </button>
          <button
            type="button"
            aria-pressed={!policyOn}
            className={clsx(styles.switchBtn, !policyOn && styles.switchOff)}
            onClick={() => setPolicyOn(false)}
          >
            Policy off
          </button>
        </span>
      </div>
      <div className={styles.questions} role="group" aria-label="Question">
        {QUESTIONS.map((q) => (
          <button
            key={q.id}
            type="button"
            aria-pressed={q.id === questionId}
            className={clsx(styles.question, q.id === questionId && styles.questionActive)}
            onClick={() => setQuestionId(q.id)}
          >
            {q.tab}
          </button>
        ))}
      </div>
      <p className={styles.questionText}>“{question.text}”</p>
      <Ask role={role} question={question} policyOn={policyOn} />
    </div>
  );
}

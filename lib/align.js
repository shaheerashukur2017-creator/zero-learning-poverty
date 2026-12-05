// Word-by-word comparison of what the child said against the expected sentence.
// Uses edit-distance alignment, so each word is marked correct, wrong, skipped or extra.

export function words(s) {
  return s.toLowerCase().replace(/[।.,!?]/g, '').split(/\s+/).filter(Boolean);
}

export function align(expected, said) {
  const a = words(expected);
  const b = words(said);
  const n = a.length;
  const m = b.length;
  const d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) d[i][0] = i;
  for (let j = 0; j <= m; j++) d[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  const ops = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      ops.unshift(a[i - 1] === b[j - 1] ? { t: 'ok', w: a[i - 1] } : { t: 'bad', w: a[i - 1], s: b[j - 1] });
      i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      ops.unshift({ t: 'miss', w: a[i - 1] });
      i--;
    } else {
      ops.unshift({ t: 'extra', s: b[j - 1] });
      j--;
    }
  }
  const correct = ops.filter((o) => o.t === 'ok').length;
  return { ops, score: Math.round((correct / n) * 100) };
}

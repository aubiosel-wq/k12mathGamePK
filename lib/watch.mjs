const interests = {
  headSha: 'GitHub default branch',
  pullRequests: 'GitHub pull requests',
  deploymentRecords: 'GitHub Vercel deployment status',
  production: 'Public app assets',
  vercelAlias: 'Vercel production alias',
  productionProof: 'Public deployment proof',
};

async function observeAgent(agent, readers, { values, unavailable }, persist) {
  async function read(field, check) {
    let value;
    try {
      value = await check();
    } catch (error) {
      unavailable.push({ agentId: agent.id, field, reason: error.message, ...(error.code && { code: error.code }) });
      await persist();
      return;
    }
    if (value !== undefined) {
      values[field] = value;
      await persist();
    }
    return value;
  }
  const head = read('headSha', () => readers.head(agent));
  const pulls = read('pullRequests', () => readers.pulls(agent));
  const production = read('production', () => readers.production(agent));
  const records = head.then((sha) => sha && read('deploymentRecords', () => readers.deployments(agent, sha)));
  const alias = read('vercelAlias', () => readers.alias(agent));
  const proof = Promise.all([head, records, alias]).then(([sha, deployments, authenticated]) => {
    if (agent.id !== 1 && !authenticated && deployments?.length
        && !unavailable.some(({ code }) => code === 'alias-not-ready' || code === 'alias-identity')) {
      return read('productionProof', () => readers.proof(agent, sha, deployments));
    }
  });
  await Promise.all([pulls, production, proof]);
}

export async function observeAgents(agents, previous, readers, onProgress) {
  const observedAt = new Date().toISOString();
  const results = agents.map(({ id }) => ({ id, values: {}, unavailable: [] }));
  function observation(complete) {
    const changes = [];
    const rows = results.map(({ id, values }) => {
      const last = previous.find(({ agentId }) => agentId === id);
      const row = { agentId: id };
      const signals = [];
      for (const [field, label] of Object.entries(interests)) {
        if (!(field in values)) continue;
        row[field] = values[field];
        if (JSON.stringify(values[field]) !== JSON.stringify(last?.[field])) signals.push(label);
      }
      if (signals.length) changes.push({ agentId: id, signals });
      return row;
    });
    return { observedAt, complete, agents: rows, changes,
      unavailable: results.flatMap(({ unavailable }) => unavailable.toSorted((a, b) => a.field.localeCompare(b.field))) };
  }
  let writes = Promise.resolve();
  function persist() {
    if (!onProgress) return;
    const snapshot = observation(false);
    writes = writes.then(() => onProgress(snapshot));
    return writes;
  }
  await Promise.all(agents.map((agent, index) => observeAgent(agent, readers, results[index], persist)));
  return observation(true);
}

import registry from './professionalEvidence.json' with { type: 'json' };

export const featuredContributions = registry.records
  .filter((record) => record.visibility === 'public' && record.featured)
  .sort((first, second) => first.featured - second.featured)
  .map((record) => ({
    title: record.name,
    text: [record.summary, record.validation, record.limitation].filter(Boolean).join(' '),
    links: [[record.name + ' PR #' + record.id.split('/').at(-1), record.url], ...(record.evidence ?? [])],
  }));

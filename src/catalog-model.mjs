// Shared pure catalog operations for the CLI and browser gallery.
export function searchCatalog(catalog, query = '', category = 'all') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return catalog.filter(row => (category === 'all' || row.category === category) &&
    words.every(word => [row.id, row.category, row.use].join(' ').toLowerCase().includes(word)));
}
export function buildPlan(catalog, ids) {
  if (!ids.length) throw new Error('Select at least one shot.');
  let cursor = 0;
  const shots = ids.map(id => {
    const row = catalog.find(item => item.id === id);
    if (!row) throw new Error('Unknown catalog shot: '+id);
    const start = cursor;
    cursor += row.durationFrames;
    return {label:id, compositionId:id, start, end:cursor, proofFrame:start+row.proofFrame};
  });
  return {fps:30, durationFrames:cursor, shots, captions:[], sounds:[]};
}

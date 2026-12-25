/* Economics for insights.json: the same finding, readings and insights as the page, worked out without one. */
const BRIEF_ECON = async load => {
  const world = load('world.json'), us = load('us.json'); if (!world || !us) return null; window.ATLAS_DATA = { world, us, status: load('status.json') || {} };
  await E.load(); E.buildCatalog(); const bare = ({ go, ...x }) => x; return { find: FX.find(), reads: FX.reads().map(bare).map(r => ({ ...r, spark: r.spark && ATL.thin(r.spark, 24) })), items: FX.insights().map(bare).map(x => x.chart && x.chart.type === 'spark' ? { ...x, chart: { ...x.chart, data: ATL.thin(x.chart.data, 40) } } : x), at: us.fetched_at || world.fetched_at };
};

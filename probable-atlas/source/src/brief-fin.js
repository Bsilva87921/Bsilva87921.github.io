/* Finance for insights.json: the same finding, readings and insights as the page, worked out without one. */
const BRIEF_FIN = async load => {
  const panel = load("markets.json"), long = load("markets-long.json"); if (!panel) return null; window.ATLAS_FIN_DATA = { panel, long, status: load("mstatus.json") || {} };
  await F.load(); const bare = ({ go, ...x }) => x; return { find: FX.find(), reads: FX.reads().map(bare).map(r => ({ ...r, spark: r.spark && ATL.thin(r.spark, 24) })), items: FX.insights().map(bare).map(x => x.chart && x.chart.type === 'spark' ? { ...x, chart: { ...x.chart, data: ATL.thin(x.chart.data, 40) } } : x), at: F.info().fetched };
};

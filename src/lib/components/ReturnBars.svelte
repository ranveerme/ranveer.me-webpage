<script lang="ts">
  // Average 3-day CAR vs the FTSE 100, from the BoE study
  const results = [
    { label: "Hikes", value: -1.71 },
    { label: "Holds", value: 0.92 },
    { label: "Cuts", value: -4.06 },
  ]

  const min = -4.5
  const max = 1.5
  const toPercent = (x: number) => ((x - min) / (max - min)) * 100
  const zero = toPercent(0)

  const barStyle = (value: number) =>
    `left: ${toPercent(Math.min(0, value))}%; width: ${Math.abs(toPercent(value) - zero)}%`

  const summary = results.map((r) => `${r.label.toLowerCase()} ${r.value}`).join(", ")
</script>

<div
  class="grid gap-3"
  role="img"
  aria-label="Average three-day return versus the FTSE 100 in percentage points: {summary}"
>
  {#each results as { label, value }}
    <div class="row text-sm">
      <span class="text-gray-400">{label}</span>
      <div class="track" style="--zero: {zero}%">
        <div class="bar" class:positive={value > 0} style={barStyle(value)}></div>
      </div>
      <span class="text-right font-semibold text-white tabular-nums">
        {value > 0 ? "+" : "−"}{Math.abs(value).toFixed(2)}
      </span>
    </div>
  {/each}
</div>
<p class="mt-3 text-sm text-gray-400">
  Average 3-day return vs FTSE 100, percentage points. Descriptive, not causal.
</p>

<style>
  .row {
    display: grid;
    grid-template-columns: 3.5rem minmax(0, 1fr) 3.5rem;
    align-items: center;
    gap: 0.75rem;
  }

  .track {
    position: relative;
    height: 10px;
  }

  .track::before {
    content: "";
    position: absolute;
    left: var(--zero);
    top: -4px;
    bottom: -4px;
    width: 1px;
    background: rgba(255, 255, 255, 0.35);
  }

  .bar {
    position: absolute;
    top: 0;
    height: 10px;
    border-radius: 2px;
    background: var(--color-primary);
  }

  .bar.positive {
    background: var(--color-secondary);
  }
</style>

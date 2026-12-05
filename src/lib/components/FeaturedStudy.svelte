<script lang="ts">
  import Link from "./Link.svelte"
  import ReturnBars from "./ReturnBars.svelte"
</script>

<section class="mt-16">
  <h2 class="mb-4 text-sm font-semibold tracking-wide text-gray-400">Featured</h2>

  <Link href="/journal/boe-decisions-and-bank-stocks-study" className="group block">
    <div
      class="glass-card featured group-hover:border-primary/60 grid items-center gap-8 md:grid-cols-2"
    >
      <div>
        <h3
          class="group-hover:text-secondary mb-3 text-2xl leading-tight font-bold tracking-tight text-white transition-colors"
        >
          How UK bank shares react to Bank of England rate decisions
        </h3>
        <p class="mb-5 text-gray-300">
          An event study of Lloyds, NatWest, Barclays and HSBC across all 16 decisions in 2023 and
          2024.
        </p>
        <span class="text-secondary font-semibold">Read the study →</span>
      </div>
      <div>
        <ReturnBars />
      </div>
    </div>
  </Link>

  <p class="mt-4 text-sm text-gray-400">
    <Link href="https://github.com/ranveerme/Bank-of-England-Decisions-UK-Bank-Stocks" external>
      See the Python code on GitHub
    </Link>
  </p>
</section>

<style>
  .featured {
    background-image: linear-gradient(160deg, rgba(217, 30, 83, 0.12), transparent 45%);
  }
</style>

<script lang="ts">
  import { onMount } from 'svelte';
  let userInfo: any = null;
  let error = '';

  const bgImage = "";
  // const bgImage = "background-image: url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp);";

  onMount(() => {
    fetchUserInfo();

    
  });
  async function fetchUserInfo() {

    const domain_1 = "https://codetitan.io"
    const domain_2 = "http://localhost:8000"

    const token = localStorage.getItem('access_token');
    if (!token) {
      console.log("No token@!")
      return;
    } 

    const res = await fetch(`${domain_1}/api/me/`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (res.ok) {
      userInfo = await res.json();
      error = '';
    } else {
      error = 'Unauthorized or error fetching user';
      userInfo = null;
    }
  }

  // Optional: smooth-scroll to sections
  function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

</script>


<!-- HERO -->
<section class="hero min-h-[80vh] bg-base-200">
  <div class="hero-content flex-col-reverse lg:flex-row gap-10">
    <div class="max-w-xl">
      <div class="badge badge-accent mb-4">Modern • Reactive • Scalable</div>
      <h1 class="text-4xl md:text-5xl font-extrabold leading-tight text-primary">
        Modern, Reactive Software That Works for You
      </h1>
      <p class="mt-4 text-base md:text-lg text-base-content/80">
        At <span class="font-semibold">CodeTitan</span>, we design and build lightning-fast, reactive applications that feel
        effortless to use — and deliver powerful results behind the scenes.
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <button class="btn btn-primary" on:click={() => scrollToId('contact')}>
          Get Started
        </button>
        <button class="btn btn-ghost border-base-300" on:click={() => scrollToId('solutions')}>
          See Solutions
        </button>
      </div>

      <!-- Quick “value stats” strip -->
      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div class="stat bg-base-100 rounded-box shadow-sm w-full p-6">
          <div class="stat-title">Deploys</div>
          <div class="stat-value text-primary">500+</div>
          <div class="stat-desc">production pushes</div>
        </div>

        <div class="stat bg-base-100 rounded-box shadow-sm w-full p-6">
          <div class="stat-title">Latency</div>
          <div class="stat-value text-secondary">↓40%</div>
          <div class="stat-desc">average reductions</div>
        </div>

        <div class="stat bg-base-100 rounded-box shadow-sm w-full p-6">
          <div class="stat-title">Automation</div>
          <div class="stat-value text-accent">3×</div>
          <div class="stat-desc">process throughput</div>
        </div>
      </div>
    </div>

    <!-- Illustration placeholder -->
    <div class="w-full max-w-lg">
      <div class="mockup-window border bg-base-300">
        <div class="bg-base-100 p-6">
          <div class="skeleton h-48 w-full rounded mb-3"></div>
          <div class="skeleton h-4 w-3/4 mb-2"></div>
          <div class="skeleton h-4 w-1/2"></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- SOLUTIONS: REACTIVE APPS -->
<section id="solutions" class="py-16 min-h-[80vh] container mx-auto px-4 bg-base-300">
  <div class="text-center max-w-3xl mx-auto">
    <h2 class="text-3xl md:text-4xl font-bold text-primary">Reactive Applications, Real Results</h2>
    <p class="mt-3 text-base-content/80">
      We craft responsive UIs with real-time interactions, resilient APIs, and cloud-ready architectures.
      Built for performance, accessibility, and maintainability.
    </p>
  </div>

  <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    <div class="card bg-base-100 border border-accent rounded-xl shadow-sm">
      <div class="card-body">
        <h3 class="card-title text-primary">Modern Frontends</h3>
        <p class="text-base-content/80">Reactive UI, SSR/ISR, accessibility, and superb UX across devices.</p>
        <div class="card-actions justify-end">
          <div class="badge badge-accent">SvelteKit</div>
          <div class="badge badge-secondary">Tailwind</div>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 border border-accent rounded-xl shadow-sm">
      <div class="card-body">
        <h3 class="card-title text-primary">Robust APIs</h3>
        <p class="text-base-content/80">Secure, versioned APIs with rate-limiting, caching, and observability.</p>
        <div class="card-actions justify-end">
          <div class="badge badge-accent">Django REST</div>
          <div class="badge badge-secondary">JWT/OAuth</div>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 border border-accent rounded-xl shadow-sm">
      <div class="card-body">
        <h3 class="card-title text-primary">Cloud-Native</h3>
        <p class="text-base-content/80">Containerized, auto-scaling services with CI/CD & zero-downtime deploys.</p>
        <div class="card-actions justify-end">
          <div class="badge badge-accent">Docker</div>
          <div class="badge badge-secondary">CDN/S3</div>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 border border-accent rounded-xl shadow-sm">
      <div class="card-body">
        <h3 class="card-title text-primary">Security Built-In</h3>
        <p class="text-base-content/80">Best practices for auth, permissions, secrets, and compliance.</p>
        <div class="card-actions justify-end">
          <div class="badge badge-accent">Zero-trust</div>
          <div class="badge badge-secondary">CSP</div>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 border border-accent rounded-xl shadow-sm">
      <div class="card-body">
        <h3 class="card-title text-primary">Performance</h3>
        <p class="text-base-content/80">Profiling, caching, and edge strategies to make apps feel instant.</p>
        <div class="card-actions justify-end">
          <div class="badge badge-accent">HTMX/WS</div>
          <div class="badge badge-secondary">Edge</div>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 border border-accent rounded-xl shadow-sm">
      <div class="card-body">
        <h3 class="card-title text-primary">Observability</h3>
        <p class="text-base-content/80">Metrics, logging, tracing, and alerting for confident operations.</p>
        <div class="card-actions justify-end">
          <div class="badge badge-accent">OpenTelemetry</div>
          <div class="badge badge-secondary">SLOs</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- DATA-DRIVEN APPS -->
<section class="py-16 min-h-[80vh] bg-base-200 bg-gradient-to-r from-primary via-secondary to-accent">
  <div class="container mx-auto px-4 grid gap-10 lg:grid-cols-2 items-center">
    <div>
      <h2 class="text-3xl md:text-4xl font-bold text-base-200">Tailored, Data-Driven Applications</h2>
      <p class="mt-3 text-base-content/80">
        We connect your data sources, model the metrics that matter, and deliver actionable insights —
        from executive dashboards to automated workflows that supercharge operations.
      </p>
      <ul class="mt-6 space-y-3">
        <li class="flex items-start gap-3">
          <span class="badge badge-accent">BI</span>
          <span>Interactive dashboards, drill-downs, scheduled reports.</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="badge badge-accent">Automation</span>
          <span>ETL pipelines, event-driven jobs, and approvals.</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="badge badge-accent">ML-Ready</span>
          <span>Clean data layers that power forecasting and scoring.</span>
        </li>
      </ul>
      <div class="mt-6">
        <button class="btn btn-secondary" on:click={() => scrollToId('contact')}>
          Talk to an Engineer
        </button>
      </div>
    </div>

    <!-- “Chart” mock (theme-aware) -->
    <div class="bg-base-100 rounded-xl shadow-lg p-6 border border-base-300">
      <div class="text-sm opacity-70 mb-2">Monthly Throughput</div>
      <div class="grid grid-cols-12 gap-2 h-40 items-end">
        {#each Array(12) as _, i}
          <div class="bg-accent/80 rounded-t w-full" style={`height:${20 + Math.abs(Math.sin(i))*70}%`}></div>
        {/each}
      </div>
      <div class="mt-4 flex justify-between text-xs opacity-60">
        <span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
<section id="contact" class="py-16">
  <div class="container mx-auto px-4">
    <div class="bg-primary text-primary-content rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <h3 class="text-2xl md:text-3xl font-bold">Let’s Build Your Competitive Advantage</h3>
        <p class="mt-2 opacity-90">Tell us where you want to go — we’ll design the system to get you there.</p>
      </div>
      <a href="/contact" class="btn btn-accent">Start a Project</a>
    </div>
  </div>
</section>
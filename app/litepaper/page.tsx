import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TwoPriceSimulator } from '@/components/simulators/TwoPriceSimulator';
import { COMBPoolSimulator } from '@/components/simulators/COMBPoolSimulator';
import { LeverageDecayVisualizer } from '@/components/simulators/LeverageDecayVisualizer';
import { InterestRateCurveECharts } from '@/components/charts/InterestRateCurveECharts';
import { CompartmentBarChartClient } from '@/components/charts/CompartmentBarChartClient';
import { RebalancingTimelineECharts } from '@/components/charts/RebalancingTimelineECharts';
import { CategoryPieChartClient } from '@/components/charts/CategoryPieChartClient';
import { VolumeChartClient } from '@/components/charts/VolumeChartClient';
import { MarketTypesTreeECharts } from '@/components/charts/MarketTypesTreeECharts';
import { RiskComparisonClient } from '@/components/charts/RiskComparisonClient';
import { RevenueAllocationClient } from '@/components/charts/RevenueBreakdownClient';
import { HierarchyTreemapECharts } from '@/components/charts/HierarchyTreemapECharts';
import { TopEntitiesBarECharts } from '@/components/charts/TopEntitiesBarECharts';
import { TopOpportunitiesChart } from '@/components/charts/TopOpportunitiesChart';
import { OpportunitiesStatsChart } from '@/components/charts/OpportunitiesStatsChart';
import { OpportunitiesByMetricChart } from '@/components/charts/OpportunitiesByMetricChart';
import { TopEntitiesMindshareTable } from '@/components/tables/TopEntitiesMindshareTable';
import { LitepaperSidebar } from '@/components/navigation/LitepaperSidebar';

export const metadata = {
  title: 'BENTO Interactive Litepaper',
  description: 'Social-Native User-Generated Prediction Markets with Leveraged Trading',
};

export default function LitepaperPage() {

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Sidebar Navigation */}
      <LitepaperSidebar />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="px-4 py-2">
          <div className="flex items-center justify-start">
            <Link href="/" className="flex items-center">
              <Image src="/logo.svg" alt="Bento" width={80} height={24} priority className="h-6 w-auto" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <article className="container mx-auto px-4 py-16 max-w-4xl prose prose-lg dark:prose-invert">
        {/* Title */}
        <div className="text-center not-prose mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            BENTO
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-4">
            Social-Native User-Generated Prediction Markets
            <br />
            With Leveraged Trading
          </p>
        </div>

        {/* TL;DR */}
        <section id="tldr" className="not-prose mb-16">
          <h2 className="text-3xl font-bold mb-6">TL;DR</h2>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3">1.1 What is Bento?</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Bento is a user-generated prediction & leveraged markets platform. It fuses a <strong>Social Creation Layer</strong> (anyone can spin up narrative markets and entity tokens) with a <strong>Leverage & Risk Layer</strong> powered by a compartmentalized COMB Pool that isolates LP risk by vertical (Sports, Politics, Crypto/Macro, etc.).
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3">1.2 Key Differentiators</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Traditional market structures (orderbooks, unified AMMs) face liquidity fragmentation and cross-contamination risk when applied to long-tail narratives. Bento addresses these challenges through:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Compartmentalized liquidity pools</strong> - Losses in one category do not affect others</li>
              <li><strong>Oracle-based pricing and settlement</strong> - External price feeds reduce manipulation risk</li>
              <li><strong>Dynamic risk parameters</strong> - Adjustable safeguards respond to utilization and volatility</li>
            </ol>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3">1.3 System Architecture</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Market Creation:</strong> Permissionless market initialization by curators and creators; outcomes must be objectively verifiable.</li>
              <li><strong>Pricing Mechanism:</strong> Dual-price system: execution prices include dynamic spreads; mark-to-market and liquidations reference external oracle TWAPs.</li>
              <li><strong>Risk Management:</strong> COMB Pool allocates capital across category-specific compartments; each compartment maintains independent risk parameters (leverage limits, maintenance margins, ADL triggers, circuit breakers).</li>
              <li><strong>Resolution:</strong> Primary resolution via established oracles; disputes resolved through bond-backed arbitration with tiered fallback mechanisms.</li>
            </ul>
          </div>

          <div className="overflow-x-auto">
            <h3 className="text-xl font-bold mb-3">1.4 Participant Value Propositions</h3>
            <table>
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Value Proposition</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Traders</td>
                  <td>Leveraged exposure to prediction markets with defined liquidation parameters and external oracle pricing</td>
                </tr>
                <tr>
                  <td>Creators/Curators</td>
                  <td>Revenue sharing from trading volume on markets they create or manage</td>
                </tr>
                <tr>
                  <td>Liquidity Providers</td>
                  <td>Yield from borrow fees and trading activity; risk isolated by category compartment</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Abstract */}
        <section id="abstract" className="mb-16">
          <h2>2. Abstract</h2>
          <p>
            Bento is a prediction and trading protocol combining two layers within a unified platform:
          </p>

          <h3>2.1 Social Prediction Layer</h3>
          <p>
            The platform enables permissionless market creation for verifiable outcomes across multiple categories:
          </p>
          <ul>
            <li>Sports: Athletes, teams, match outcomes, performance metrics</li>
            <li>Culture: Creators, entertainment events, social trends</li>
            <li>Finance: Corporate earnings, macroeconomic releases, token listings</li>
          </ul>
          <p>
            These <strong>Narrative Markets</strong> use permissionless creation and rapid settlement mechanisms. Resolution occurs as underlying events conclude, using a multi-tiered oracle system.
          </p>

          <h3>2.2 Leveraged Trading Layer</h3>
          <p>
            Markets meeting liquidity and oracle criteria are upgraded to support leveraged trading. Participants can:
          </p>
          <ul>
            <li>Post collateral and take directional positions (YES/NO)</li>
            <li>Apply leverage multipliers (maximum 30x for lowest-risk categories)</li>
            <li>Maintain positions with perpetual-style exposure until resolution or liquidation</li>
          </ul>
          <p>
            Notional exposure beyond posted collateral is sourced from the <strong>COMB Pool</strong>, a compartmentalized liquidity engine that functions as the counterparty. Key architectural differences from traditional perpetual platforms:
          </p>

          <div className="overflow-x-auto not-prose my-6">
            <h4 className="text-lg font-bold mb-3">Traditional Perps vs Bento COMB Pool</h4>
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Traditional Perps</th>
                  <th>Bento COMB Pool</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Liquidity Structure</td>
                  <td>Orderbook-based</td>
                  <td>Compartmentalized pool by category</td>
                </tr>
                <tr>
                  <td>Risk Controls</td>
                  <td>Universal parameters</td>
                  <td>Per-compartment limits & curves</td>
                </tr>
                <tr>
                  <td>Cascade Protection</td>
                  <td>Cascade liquidations through orderbook</td>
                  <td>Isolated failures by narrative type</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>2.3 Architectural Rationale</h3>
          <p><strong>Limitations of Existing Models:</strong></p>
          <ul>
            <li>Binary choice: Current platforms either offer social/viral markets with limited capital efficiency, or institutional leverage products with restricted market creation</li>
            <li>Liquidity fragmentation: Orderbook-based leveraged prediction markets require dedicated liquidity per instrument, creating scaling constraints</li>
            <li>Undifferentiated risk: Unified pool models (CDP-style) expose all LPs to correlated shocks across uncorrelated categories; narrative markets can experience probability repricing from 20% to 99% on single information releases</li>
          </ul>

          <p><strong>Design Solutions:</strong></p>
          <ul>
            <li><strong>Permissionless Market Creation:</strong> Low-friction onboarding for market creators; incentive alignment through fee sharing for curators, creators, and early participants</li>
            <li><strong>Compartmentalized Liquidity:</strong> Category-specific capital allocation isolates losses; one vertical's failure does not cascade to others</li>
            <li><strong>External Price Oracles:</strong> Pricing derived from established prediction venues (Polymarket/Kalshi) reduces need for internal liquidity bootstrapping and manipulation surface area</li>
          </ul>

          <p>This dual-layer structure enables: permissionless narrative market creation, meaningful leverage access for traders, and isolated risk management per category.</p>
        </section>

        {/* Why Bento Exists */}
        <section id="why" className="mb-16">
          <h2>3. Market Context and Opportunity</h2>

          <h3>3.1 Existing Market Coverage Constraints</h3>
          <p>
            Recent prediction market platforms have demonstrated that decentralized price discovery can aggregate distributed information more efficiently than centralized forecasting methods. The mechanism is straightforward: market prices represent live consensus probabilities incorporating diverse participant knowledge.
          </p>
          <p>
            However, despite recent volume growth, current platforms concentrate on a narrow subset of potential markets: national elections, major economic data releases, tier-one sporting events, and select corporate/geopolitical outcomes.
          </p>
          <p>
            This coverage gap represents a structural limitation: traditional prediction platforms do not economically scale to support high-frequency, lower-liquidity markets across the long tail of verifiable outcomes.
          </p>

          {/* Visual 1 - Market Category Hierarchy */}
          <div className="not-prose my-8">
            <HierarchyTreemapECharts />
          </div>

          {/* Visual 2 - Top Entities by Volume */}
          <div className="not-prose my-8">
            <TopEntitiesBarECharts />
          </div>

          {/* Top Entities by Mindshare Table */}
          <div className="not-prose my-8">
            <TopEntitiesMindshareTable />
          </div>

          <h3>3.2 Informal Prediction Activity in Social Platforms</h3>
          <p>
            Significant forecasting activity already occurs in unstructured formats across social platforms: group chats, specialized communities, fan forums, and topic-specific channels. Participants make public predictions, stake reputation on outcomes, and establish track records within their communities. However, these predictions lack: capital backing, formalized resolution mechanisms, or liquid transferable instruments representing belief.
          </p>
          <p>
            Bento's social layer formalizes this existing behavior by providing market infrastructure for community-driven narratives. Creators can instantiate markets matching community discourse; participants can stake capital alongside reputation; outcomes are verifiably resolved through oracle systems.
          </p>

          <h3>3.3 Capital Efficiency Limitations Without Leverage</h3>
          <p>
            A second structural constraint affects information monetization: most social prediction platforms offer only 1x exposure.
          </p>
          <p>
            When participants possess early information (e.g., insider knowledge of personnel changes, unreleased product announcements, or emerging trends), they cannot efficiently translate this informational advantage into proportional returns. Converting a $100 conviction into materially meaningful PnL requires accessing either derivative markets or speculative assets with embedded leverage (e.g., low-cap tokens).
          </p>
          <p>
            This creates a mismatch: participants with the highest information quality cannot monetize it efficiently within prediction market infrastructure. They are constrained to either: accepting linear returns on small stakes, or migrating to unrelated asset classes.
          </p>
          <p>
            Bento's leverage layer addresses this by providing margin access to high-signal narratives - particularly those with robust external oracle pricing - enabling traders to scale position sizes commensurate with their conviction level.
          </p>

          <h3>3.4 Market Opportunity Quantification</h3>
          <p>
            Analysis of social platform engagement data (YouTube, Reddit, Twitter) reveals significant addressable market opportunity for prediction markets. High-engagement narratives in these platforms currently lack formalized prediction market infrastructure despite demonstrated user interest.
          </p>

          {/* Market Opportunity Data Sources - moved above Top Untapped Markets */}
          <div className="not-prose my-8">
            <OpportunitiesStatsChart />
          </div>

          {/* Top Untapped Market Opportunities */}
          <div className="not-prose my-8">
            <TopOpportunitiesChart />
          </div>

          {/* Opportunities by Metric - Interactive Chart */}
          <div className="not-prose my-8">
            <OpportunitiesByMetricChart />
          </div>
        </section>

        {/* Core Design Philosophy */}
        <section id="design" className="mb-16">
          <h2>4. Design Principles</h2>
          <p>The platform architecture is guided by four core principles:</p>

          <ol>
            <li>
              <strong>User Engagement Precedes Financial Sophistication.</strong> Market participation is driven primarily by narrative interest rather than financial engineering expertise. Bento prioritizes low-friction market creation and social coordination interfaces, with economic incentives designed to support community-driven content generation.
            </li>
            <li>
              <strong>Leverage Access Requires Market Quality Thresholds.</strong> Markets qualify for leverage based on demonstrated characteristics: sustained trading interest, unambiguous resolution criteria, and external oracle price feeds. This graduation model filters for signal quality before enabling margin trading.
            </li>
            <li>
              <strong>Liquidity Provider Capital Requires Compartmentalized Protection.</strong> Unified liquidity pools expose LPs to uncorrelated risks across disparate categories. Bento's COMB pool allocates capital into category-specific compartments (Sports, Politics, Crypto/Macro, Culture, etc.), each with independent: utilization limits, interest rate curves, and risk management parameters. Losses in one category do not propagate to others.
            </li>
            <li>
              <strong>Risk Management Must Account for Binary Event Dynamics.</strong> Unlike continuously-traded assets, binary prediction markets exhibit gap risk: probabilities can shift from 20% to 95% instantaneously on information releases. The system implements: compartment-level liquidation logic, oracle-based mark-to-market to avoid orderbook cascades, and isolated circuit breakers per category.
            </li>
          </ol>
        </section>

        {/* System Overview */}
        <section id="system-overview" className="mb-16">
          <h2>5. System Architecture</h2>
          <p>Bento operates as a dual-layer protocol within a unified interface.</p>

          <h3>5.1 Layer Separation and Functionality</h3>

          <div className="grid md:grid-cols-2 gap-6 not-prose my-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
              <h4 className="text-lg font-bold mb-3">SOCIAL PREDICTION LAYER</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• Permissionless market initialization</li>
                <li>• Binary outcome markets and entity tokens</li>
                <li>• Peer-to-peer position taking</li>
                <li>• Multi-tiered oracle resolution system</li>
                <li>• Fee sharing for creators, curators, and traders</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6">
              <h4 className="text-lg font-bold mb-3">LEVERAGED TRADING LAYER</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• Collateralized positions on qualified markets</li>
                <li>• Directional exposure (YES/NO) with leverage up to 30x</li>
                <li>• COMB pool as counterparty and liquidity source</li>
                <li>• External oracle pricing (Polymarket/Kalshi TWAPs)</li>
                <li>• Compartmentalized liquidation and risk controls</li>
              </ul>
            </div>
          </div>

          <p>
            The layers share: user authentication, market discovery interfaces, and reputation tracking. However, they maintain separate capital pools and risk parameters. Solvency is not shared between layers. A failure in the social prediction layer does not affect leveraged trading capital, and vice versa.
          </p>

          <div className="overflow-x-auto not-prose my-8">
            <h4 className="text-lg font-bold mb-3">Competitive Matrix</h4>
            <table className="text-xs">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Type</th>
                  <th>Social Creation</th>
                  <th>Leverage</th>
                  <th>Oracle Model</th>
                  <th>LP Risk Isolation</th>
                  <th>Settlement</th>
                  <th>Long-Tail</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bento</strong></td>
                  <td>Prediction + Leverage</td>
                  <td>✓ Permissionless</td>
                  <td>✓ Up to 30x</td>
                  <td>External + TWAP</td>
                  <td>✓ Compartments</td>
                  <td>Fast (2hr)</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>Polymarket</strong></td>
                  <td>Prediction</td>
                  <td>~ Improving</td>
                  <td>✗</td>
                  <td>Internal</td>
                  <td>MM Risk</td>
                  <td>24-72hr</td>
                  <td>~ Limited</td>
                </tr>
                <tr>
                  <td><strong>Kalshi</strong></td>
                  <td>Prediction</td>
                  <td>✗ Centralized</td>
                  <td>✗</td>
                  <td>Regulated</td>
                  <td>MM Risk</td>
                  <td>Regulated</td>
                  <td>✗</td>
                </tr>
                <tr>
                  <td><strong>Manifold</strong></td>
                  <td>Prediction</td>
                  <td>✓</td>
                  <td>✗</td>
                  <td>Community</td>
                  <td>Play Money</td>
                  <td>Variable</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>Augur</strong></td>
                  <td>Prediction</td>
                  <td>✓</td>
                  <td>✗</td>
                  <td>REP Staking</td>
                  <td>Decentralized</td>
                  <td>7+ days</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>dYdX</strong></td>
                  <td>Perps</td>
                  <td>✗</td>
                  <td>✓ Up to 20x</td>
                  <td>Orderbook</td>
                  <td>✗ Cross-asset</td>
                  <td>Instant</td>
                  <td>✗</td>
                </tr>
                <tr>
                  <td><strong>GMX</strong></td>
                  <td>Perps</td>
                  <td>✗</td>
                  <td>✓ Up to 50x</td>
                  <td>Chainlink</td>
                  <td>✗ Global GLP</td>
                  <td>Instant</td>
                  <td>✗</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Social Trading Engine */}
        <section id="social-engine" className="mb-16">
          <h2>6. Social Prediction Layer: Participant Roles</h2>

          <div className="overflow-x-auto not-prose my-6">
            <h3 className="text-xl font-bold mb-3">6.1 Role Definitions and Incentives</h3>
            <table>
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Function</th>
                  <th>Revenue Model</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Curators</strong></td>
                  <td>Manage category-level market taxonomies (e.g., UFC, F1, Premier League, Elections); maintain entity registries and market standards</td>
                  <td>Proportional fee share from all markets within their managed category</td>
                </tr>
                <tr>
                  <td><strong>Creators</strong></td>
                  <td>Initialize individual markets with defined resolution criteria, expiration parameters, and oracle specifications</td>
                  <td>Per-market fee based on trading volume</td>
                </tr>
                <tr>
                  <td><strong>Traders</strong></td>
                  <td>Take positions on market outcomes; hold entity tokens for medium-term exposure</td>
                  <td>PnL from correct predictions; capital gains from entity token appreciation</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Curators compete for category management rights through staking mechanisms; revenue alignment incentivizes maintaining high-quality, actively-traded markets. Creators are compensated proportionally to the volume their markets generate, incentivizing creation of markets with verifiable outcomes and participant interest.
          </p>

          <h3>6.2 Entity Token Mechanics</h3>
          <p>Each tracked entity (athlete, team, political figure, creator, etc.) is represented by an <strong>Entity Token</strong> with the following characteristics:</p>
          <ul>
            <li>ERC-20 compatible fungible token</li>
            <li>Backed by USDC liquidity pool</li>
            <li>Initial distribution via auction; secondary trading on AMM</li>
          </ul>
          <p>Entity Token price history functions as a time-series representation of market sentiment toward that entity's performance or relevance.</p>

          <h3>6.3 Market Structure Taxonomy</h3>
          <ol>
            <li>
              <strong>Binary Outcome Markets</strong>
              <ul>
                <li>Format: YES/NO on verifiable proposition</li>
                <li>Example: "Will Player X score ≥2 goals in tonight's match?"</li>
                <li>Mechanism: YES positions stake entity tokens; NO positions stake USDC; losing side's capital transfers to winners</li>
              </ul>
            </li>
            <li>
              <strong>Head-to-Head Markets</strong>
              <ul>
                <li>Format: Entity A vs Entity B comparative outcome</li>
                <li>Example: "Team X vs Team Y – who performs better this week?"</li>
                <li>Mechanism: Each side stakes their respective entity tokens; losing entity's staked value transfers to winning side</li>
              </ul>
            </li>
            <li>
              <strong>Range/Distribution Markets</strong>
              <ul>
                <li>Format: Outcome falls within discrete ranges</li>
                <li>Example: "Where will ETH close on Dec 31?" with price buckets: &lt;$2.5k, $2.5-3k, &gt;$3k</li>
                <li>Mechanism: Participants allocate stakes across ranges; correct range captures all staked capital</li>
              </ul>
            </li>
          </ol>
          <p>This taxonomy addresses the primary prediction market use cases: binary propositions, comparative contests, and probability distributions.</p>

          {/* Visual 4 - Market Types Breakdown */}
          <div className="not-prose my-8">
            <MarketTypesTreeECharts />
          </div>
        </section>

        {/* Entity Tokens and Market Mechanics */}
        <section id="entity-tokens" className="mb-16">
          <h2>7. Entity Token Economics</h2>

          <h3>7.1 Token Supply Parameters</h3>
          <p>Each entity receives a dedicated ERC-20 token with standardized supply parameters:</p>
          <ul>
            <li><strong>Maximum Supply:</strong> 1,000,000,000 tokens (fixed)</li>
            <li><strong>Initial Circulating Supply:</strong> 50,000,000 tokens (5% of max)</li>
            <li><strong>Vested Supply:</strong> 950,000,000 tokens (95% of max)</li>
          </ul>
          <p>
            <strong>Launch Mechanics:</strong> The initial 5% circulating supply is distributed via auction at a fixed raise of 10,000 USDC, establishing an initial FDV of 200,000 USDC. Auction proceeds are deployed as initial liquidity in a Uniswap v4 pool, enabling immediate secondary market trading.
          </p>
          <p>
            <strong>Vesting Schedule:</strong> The remaining 95% supply is subject to a 7-day lock period. Post-lock, this supply is released gradually according to a defined emission schedule, primarily allocated to user incentives and staking rewards.
          </p>

          <div className="overflow-x-auto not-prose my-8">
            <h3 className="text-xl font-bold mb-3">7.2 Market Structure</h3>
            <table className="text-xs">
              <thead>
                <tr>
                  <th>Market Type</th>
                  <th>Description</th>
                  <th>Example</th>
                  <th>Staking Mechanism</th>
                  <th>Resolution</th>
                  <th>Why It Exists</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Binary</td>
                  <td>YES/NO on verifiable events</td>
                  <td>"Will Player X score ≥2 goals?"</td>
                  <td>• YES: Entity tokens<br/>• NO: USDC</td>
                  <td>Event occurs → YES wins<br/>Event doesn't → NO wins</td>
                  <td>Simplest on-ramp; anchors pricing for other formats</td>
                </tr>
                <tr>
                  <td>Versus</td>
                  <td>Head-to-head entity competition</td>
                  <td>"Team X vs Team Y this week"</td>
                  <td>• Each side: Their entity tokens<br/>• No USDC leg</td>
                  <td>Loser's tokens → Winner's pool<br/>Value flows between tokens</td>
                  <td>Native for matchups, elections, rivalries</td>
                </tr>
                <tr>
                  <td>Range</td>
                  <td>Probability distribution across outcomes</td>
                  <td>"ETH close on Dec 31?"<br/>&lt;$2.5k | $2.5-3k | &gt;$3k</td>
                  <td>• Stake across ranges<br/>• Express full distribution</td>
                  <td>Winning range takes all pooled stakes</td>
                  <td>Efficient info aggregation; harder to game</td>
                </tr>
                <tr>
                  <td>Fantasy</td>
                  <td>Build optimal lineup within constraints</td>
                  <td>"Build your dream team for the next 3 EPL Matches"</td>
                  <td>• Draft tokens within budget<br/>• Entity tokens as players</td>
                  <td>Highest scoring lineup wins pool</td>
                  <td>Skill-based; combines multiple entities</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing, Liquidity, and Resolution */}
        <section id="pricing-resolution" className="mb-16">
          <h2>8. Pricing, Liquidity, and Resolution</h2>

          <h3>8.1 LMSR Pricing</h3>
          <p>
            Bento uses liquidity-sensitive LMSR for continuous pricing between 0 and 1, with depth that scales with volume.
          </p>

          <h3>8.2 Resolution Flow</h3>
          <p><strong>Fast, credible resolution in 3 steps:</strong></p>

          <p><strong>Step 1: Creator Resolution (T+0)</strong></p>
          <ul>
            <li>Creator submits result immediately after event</li>
            <li>Stakes reputation & future fees on accuracy</li>
            <li>Works for all user-created markets</li>
          </ul>

          <p><strong>Step 2: Dispute Window (2 hours)</strong></p>
          <ul>
            <li>Any participant can challenge with bond (≥ creator fee)</li>
            <li>Must provide evidence (links, scores, data)</li>
            <li>No dispute = resolution finalizes</li>
          </ul>

          <p><strong>Step 3: Arbitration (if disputed)</strong></p>

          <div className="overflow-x-auto not-prose my-6">
            <h4 className="text-lg font-bold mb-3">Oracle Hierarchy</h4>
            <table className="text-xs">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Primary Oracle</th>
                  <th>Secondary / Consensus</th>
                  <th>Final Fallback</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Crypto/Macro (price events)</td>
                  <td>Pyth (on-chain)</td>
                  <td>SEDA / Chainlink; major CEX composite</td>
                  <td>Governance arbitration with immutable data refs</td>
                </tr>
                <tr>
                  <td>Sports</td>
                  <td>League/tournament official APIs; Opta/StatsPerform</td>
                  <td>Reputable sports data aggregators; broadcast tickers. Ex: Sportsmonk</td>
                  <td>Governance arbitration with video/log evidence</td>
                </tr>
                <tr>
                  <td>Politics</td>
                  <td>Official election results (SoS/AP)</td>
                  <td>Polymarket/Kalshi final settlement</td>
                  <td>Governance arbitration with public records</td>
                </tr>
                <tr>
                  <td>Economy/Policy</td>
                  <td>Official bureau releases (BLS, BEA, etc.)</td>
                  <td>Polymarket/Kalshi final settlement</td>
                  <td>Governance arbitration</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto not-prose my-6">
            <h3 className="text-xl font-bold mb-3">8.3 Incentive Structure</h3>
            <table>
              <thead>
                <tr>
                  <th>Outcome</th>
                  <th>Creator</th>
                  <th>Disputer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Creator Correct</td>
                  <td>Keeps fees + gets dispute bond</td>
                  <td>Loses bond</td>
                </tr>
                <tr>
                  <td>Creator Wrong</td>
                  <td>Loses all fees</td>
                  <td>Gets creator fees + bond back</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>8.4 Anti-griefing & Safety Guards</h3>
          <ul>
            <li><strong>Minimum economic weight:</strong> disputers must have participated or hold the dispute token.</li>
            <li><strong>Bond scaling:</strong> the dispute bond scales with market TVL/fees; high-TVL markets require larger bonds (1% of the TVL or $10k whichever is lower)</li>
            <li><strong>Reputation & rate limits:</strong> creators with repeated wrong resolutions are down-tiered or delisted from public leagues; disputers with serial failed disputes face cooldowns or higher bonds.</li>
            <li><strong>Frozen state during dispute:</strong> payouts are paused while arbitration is active; users can still see provisional PnL.</li>
            <li><strong>Evidence schema:</strong> disputes must attach structured evidence (URLs, screenshots with timestamps, oracle block numbers). Non-conforming submissions auto-fail</li>
          </ul>
        </section>

        {/* Why Leverage Is Necessary */}
        <section id="leverage-why" className="mb-16">
          <h2>9. Rationale for Leverage Integration</h2>

          <h3>9.1 Capital Efficiency Constraints in 1x Markets</h3>
          <p>Participants with high-conviction views on narrative outcomes face capital efficiency limitations in unlevered markets. Example theses include:</p>
          <ul>
            <li>Athlete performance breakthroughs</li>
            <li>Political personnel changes</li>
            <li>Token listing or partnership announcements</li>
          </ul>
          <p>Expressing such views with meaningful position sizing requires capital allocation proportional to desired notional exposure. At 1x, a $10,000 conviction requires $10,000 capital commitment.</p>

          <p><strong>Current Market Access:</strong></p>
          <ul>
            <li><strong>Crypto perpetuals:</strong> Leverage up to 50x readily available on major platforms</li>
            <li><strong>Sports betting:</strong> Typically capped at 1x with additional position size limits</li>
            <li><strong>Prediction markets:</strong> Generally 1x with limited market coverage</li>
          </ul>
          <p>This creates an information monetization gap: participants with superior information cannot efficiently translate that edge into proportional returns without migrating to unrelated asset classes.</p>

          <h3>9.2 Narrative Markets as an Underserved Asset Class</h3>
          <p>Leverage is readily accessible for traditional financial assets: cryptocurrencies, commodities, foreign exchange, and equities.</p>
          <p>However, outcomes that generate significant public attention and information flow include:</p>
          <ul>
            <li>Competitive matchups and sporting outcomes</li>
            <li>Political transitions and policy decisions</li>
            <li>Corporate leadership changes and strategic announcements</li>
            <li>Entertainment industry events and creator milestones</li>
            <li>Regulatory developments and legal proceedings</li>
          </ul>
          <p>
            These narrative-driven outcomes represent high information density environments where participant edge may be substantial. Current infrastructure does not provide scalable, permissionless leverage access to this category.
          </p>

        </section>

        {/* Why Traditional Models Fail */}
        <section id="traditional-fail" className="mb-16">
          <h2>10. Why Traditional Leverage Models Fail</h2>

          <h3>10.1 Orderbook-Based Architecture</h3>
          <p><strong>Theoretical Model:</strong> Each narrative is listed as a discrete perpetual contract; traders submit limit orders creating bid/ask spreads.</p>

          <p><strong>Failure Modes for Narrative Markets:</strong></p>

          <p><strong>1. Liquidity Fragmentation Across Instruments</strong></p>
          <ul>
            <li>Bitcoin perpetuals consolidate liquidity into a single instrument</li>
            <li>Narrative markets require hundreds of concurrent orderbooks: "Will CEO resign?", "Will athlete achieve milestone?", "Will legislation pass?"</li>
            <li>Market makers cannot economically maintain deep liquidity across 500+ simultaneous low-volume books</li>
            <li>Result: Prohibitively wide bid-ask spreads or complete absence of quoted prices</li>
          </ul>

          <p><strong>2. Unhedgeable Inventory Exposure</strong></p>
          <ul>
            <li>Cryptocurrency market makers hedge inventory across multiple venues with correlated instruments</li>
            <li>Narrative market makers have no hedging venue for binary propositions like "Will official withdraw by Friday?"</li>
            <li>High-leverage positions (e.g., 30x) create concentrated, unhedgeable tail risk</li>
            <li>Result: Market makers demand prohibitive spreads or decline to provide liquidity</li>
          </ul>

          <p><strong>3. Liquidation-Induced Orderbook Cascades</strong></p>
          <ul>
            <li>Thin orderbooks combined with binary event resolution create cascade risk</li>
            <li>Single large liquidation order can exhaust available liquidity tiers</li>
            <li>Binary news events can shift probabilities from 20% to 95% within seconds</li>
            <li>Result: Sequential forced liquidations exhaust orderbook depth, triggering system-wide position unwinding</li>
          </ul>

          <h3>10.2 Unified Pool Architecture (CDP Model)</h3>
          <p><strong>Theoretical Model:</strong> A single USDC pool backs all markets; traders borrow against collateral, with the pool acting as counterparty.</p>

          <p><strong>Failure Modes for Narrative Market Application:</strong></p>

          <p><strong>1. Undifferentiated Systemic Exposure</strong></p>
          <ul>
            <li>Single pool simultaneously exposed to uncorrelated categories</li>
            <li>Concurrent adverse outcomes across Politics, Sports, and Technology can exhaust pool capital</li>
            <li>No isolation barriers between risk types</li>
            <li>Result: System-wide insolvency from compounded category-specific losses</li>
          </ul>

          <p><strong>2. Inability to Calibrate Risk Parameters by Category</strong></p>
          <ul>
            <li>Politics: Probability distributions can shift from 5% to 90% on single information releases</li>
            <li>Sports: Generally exhibit smoother probability distributions aligned with pre-event fundamentals</li>
            <li>Crypto: Continuous 24/7 trading with deep external liquidity for hedging</li>
            <li>Result: High-volatility categories impose excessive risk on low-volatility category participants</li>
          </ul>

          <p><strong>3. Adverse Selection Through Cross-Subsidization</strong></p>
          <ul>
            <li>Profitable categories continuously subsidize losses in unprofitable categories</li>
            <li>Risk-averse LPs exit when returns do not compensate for blended risk exposure</li>
            <li>Pool composition shifts toward risk-seeking capital</li>
            <li>Result: Capital quality degradation and increased system fragility</li>
          </ul>

          <p><strong>4. Absence of Isolated Recovery Paths</strong></p>
          <ul>
            <li>Significant drawdown triggers platform-wide liquidity constraints</li>
            <li>Recovery options: LP dilution, withdrawal restrictions, or system shutdown</li>
            <li>No mechanism for category-specific capital replenishment</li>
            <li>Result: Single category failure can render entire platform insolvent</li>
          </ul>

          <div className="overflow-x-auto not-prose my-8">
            <h3 className="text-xl font-bold mb-3">10.3 The Solution: Problem-Solution Matrix</h3>
            <table>
              <thead>
                <tr>
                  <th>Problem</th>
                  <th>COMB Solution</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Liquidity Fragmentation</td>
                  <td>Shared pools per category, not per market</td>
                </tr>
                <tr>
                  <td>Unhedgeable Risk</td>
                  <td>Compartments limit exposure to specific verticals</td>
                </tr>
                <tr>
                  <td>Cascade Protection</td>
                  <td>Oracle-based liquidations, not orderbook</td>
                </tr>
                <tr>
                  <td>Systemic Correlation</td>
                  <td>Isolated compartments can't contaminate each other</td>
                </tr>
                <tr>
                  <td>Risk Differentiation</td>
                  <td>Each compartment has custom parameters</td>
                </tr>
                <tr>
                  <td>Cross-Subsidization</td>
                  <td>Sports profits stay in sports</td>
                </tr>
                <tr>
                  <td>Recovery Path</td>
                  <td>72-hour rebalancing heals individual compartments</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Bento's Leveraged Prediction Markets */}
        <section id="leverage" className="mb-16">
          <h2>11. Bento's Leveraged Prediction Markets</h2>

          <h3>11.1 Opening a Position</h3>
          <p><strong>Step-by-step process:</strong></p>
          <ol>
            <li>The user selects an eligible narrative market: Example: "Will XYZ striker start in the World Cup final?"</li>
            <li>The user chooses YES (long) or NO (short).</li>
            <li>The user posts collateral, say $100.</li>
            <li>The user selects leverage, say 10x.</li>
          </ol>

          <p><strong>Result:</strong></p>
          <ul>
            <li>Notional exposure = $1,000</li>
            <li>Borrowed amount = $900 from relevant COMB compartment</li>
            <li>Borrow fee = Dynamic APR based on compartment utilization</li>
          </ul>

          <h3>11.2 Mark-to-Market and PnL</h3>
          <p>Bento needs a fair "live price" for the YES/NO outcome to:</p>
          <ul>
            <li>Update unrealized PnL</li>
            <li>Check maintenance margin</li>
            <li>Trigger liquidation if needed</li>
          </ul>

          <p><strong>Oracle mechanism:</strong></p>
          <ul>
            <li>Source: External prediction markets (Polymarket/Kalshi)</li>
            <li>Processing: Implied probability with short TWAP to avoid micro-spikes</li>
            <li>Output: Index price for mark-to-market</li>
          </ul>

          <p>This provides: Continuous pricing from deep, external venue, and Resistance to in-app manipulation.</p>

          <div className="overflow-x-auto not-prose my-6">
            <h3 className="text-xl font-bold mb-3">11.3 Risk Tier Parameters</h3>
            <table className="text-xs">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Example Markets</th>
                  <th>Max Leverage</th>
                  <th>Maint. Margin</th>
                  <th>ADL Trigger</th>
                  <th>Circuit Breaker</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>T1</td>
                  <td>BTC/ETH majors; EPL mainlines</td>
                  <td>30×</td>
                  <td>3%</td>
                  <td>85% compartment util</td>
                  <td>TBD</td>
                </tr>
                <tr>
                  <td>T2</td>
                  <td>Top-10 sports</td>
                  <td>20×</td>
                  <td>5%</td>
                  <td>85% util</td>
                  <td>TBD</td>
                </tr>
                <tr>
                  <td>T3</td>
                  <td>Long-tail crypto; niche sports</td>
                  <td>10×</td>
                  <td>5%</td>
                  <td>75% util</td>
                  <td>TBD</td>
                </tr>
                <tr>
                  <td>T4</td>
                  <td>New/volatile narratives</td>
                  <td>5×</td>
                  <td>7%</td>
                  <td>75% util</td>
                  <td>TBD</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>11.4 Liquidation Mathematics</h3>
          <p><strong>Example Position:</strong></p>
          <ul>
            <li>Collateral C₀ = $500</li>
            <li>Leverage = 10x</li>
            <li>Notional N = $5,000</li>
            <li>Maintenance margin = 3% of N → MM = $150</li>
            <li>Fees: Open 0.30%, Close 0.10%, Liquidation Fee 1%</li>
            <li>Borrow APR 15% (ignore intra-day accrual)</li>
          </ul>

          <p><strong>1) At open:</strong></p>
          <pre><code>Open fee = 0.003 × 5,000 = 15
Net collateral Cnet = 500 - 15 = 485</code></pre>

          <p><strong>2) Maintenance breach level (with 3% MM):</strong></p>
          <pre><code>Equity = Cnet + PnL
Breach when Equity &lt; MM = 150
→ PnL &lt; 150 - 485 = -335
As % move on N: -335/5,000 = -6.7%</code></pre>

          <p><strong>3) Liquidation that wipes trader (returns 0):</strong></p>
          <p>Trader is left with nothing after close fee and liquidation fee, residual equity E at liquidation must satisfy:</p>
          <pre><code>E - CloseFee - 0.01E ≤ 0
⇒ E - 5 - 0.01E ≤ 0
⇒ 0.99E ≤ 5
⇒ E ≤ 5.0505</code></pre>

          <p>Required oracle-marked loss:</p>
          <pre><code>Loss ≥ 485 - 5.0505 = 479.9495
Loss/N ≥ 479.9495/5,000 ≈ 9.599%</code></pre>

          <p>Using -9.60% oracle move:</p>
          <pre><code>PnL = -0.096 × 5,000 = -480
Equity at liquidation E = 485 - 480 = 5 (≤ 5.0505 threshold)</code></pre>

          <h3>11.5 No-Cascade Liquidations</h3>
          <p><strong>The crucial difference from orderbook models:</strong></p>

          <p><strong>Orderbook liquidation:</strong></p>
          <ul>
            <li>Liquidation slams through thin orderbook</li>
            <li>Triggers chain reaction of forced sells</li>
            <li>Price discovery through panic selling</li>
            <li>System-wide cascade risk</li>
          </ul>

          <p><strong>Bento pool liquidation:</strong></p>
          <ul>
            <li>COMB pool acts as counterparty</li>
            <li>Settles at TWAP oracle price (external)</li>
            <li>No internal price impact</li>
            <li>No cascade possible</li>
          </ul>

          <p>A liquidation in Bento closes against the pool at fair oracle-driven mark, not through orderbook dumping.</p>
        </section>

        {/* COMB Pool Section */}
        <section id="comb" className="mb-16">
          <h2>12. The COMB Pool</h2>

          <h3>12.1 What It Is</h3>
          <p>
            The COMB (Compartmentalized Omnibus Market Backing) pool is Bento's liquidity engine for leveraged trading.
          </p>

          <p><strong>How it works:</strong></p>
          <ul>
            <li>LPs deposit USDC into a single vault</li>
            <li>USDC automatically splits across compartments</li>
            <li>Each compartment backs a specific category</li>
          </ul>

          <div className="overflow-x-auto not-prose my-6">
            <h4 className="text-lg font-bold mb-3">Default Compartment Allocation</h4>
            <table>
              <thead>
                <tr>
                  <th>Compartment</th>
                  <th>Allocation</th>
                  <th>Focus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sports</td>
                  <td>40%</td>
                  <td>Major leagues, tournaments</td>
                </tr>
                <tr>
                  <td>Politics</td>
                  <td>20%</td>
                  <td>Elections, governance</td>
                </tr>
                <tr>
                  <td>Crypto/Macro</td>
                  <td>25%</td>
                  <td>Token prices, economic data</td>
                </tr>
                <tr>
                  <td>Culture</td>
                  <td>15%</td>
                  <td>Entertainment, celebrities</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>Example:</strong> LP deposits 1,000 USDC → Automatically becomes:</p>
          <ul>
            <li>400 USDC in Sports</li>
            <li>200 USDC in Politics</li>
            <li>250 USDC in Crypto/Macro</li>
            <li>150 USDC in Culture</li>
          </ul>

          <h3>12.2 Rationale for Compartmentalization</h3>
          <p>
            Unified pool architectures expose LPs to correlated systemic risk across uncorrelated event categories. In narrative markets, information releases can shift outcome probabilities from 20% to 99% within minutes. Compartmentalization provides:
          </p>

          <ul>
            <li>Isolated risk containment: Losses in Sports do not reduce Politics compartment capital</li>
            <li>Category-specific parameter calibration: Each vertical maintains risk controls appropriate to its volatility profile</li>
            <li>Diversified exposure without cross-contamination: LPs gain exposure across categories without forcing loss socialization</li>
            <li>Bounded failure domains: Single category insolvency does not trigger platform-wide capital depletion</li>
          </ul>
        </section>

        {/* COMB Pool Simulator */}
        <section id="comb-simulator" className="not-prose my-16">
          <h2 className="text-3xl font-bold mb-6">COMB Pool Simulator</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Simulate PnL shocks and watch how the system rebalances over 72 hours. Notice how compartment
            isolation prevents contagion across categories.
          </p>
          <Suspense fallback={<div className="h-96 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />}>
            <COMBPoolSimulator />
          </Suspense>
        </section>

        {/* Rebalancing Timeline */}
        <section className="not-prose my-16">
          <h2 className="text-3xl font-bold mb-6">72-Hour Rebalancing Process</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            After PnL events, compartments gradually return to target allocations through hourly transfers.
            This prevents shock liquidity movements while allowing the system to heal.
          </p>
          <RebalancingTimelineECharts />
        </section>

        {/* Continue with remaining sections... Due to character limits, I'll add the rest in the next part */}

        {/* Two-Price System */}
        <section id="pricing" className="mb-16">
          <h2>13. Bento Risk & Pricing Framework</h2>

          <h3>13.1 Core Components</h3>
          <p><strong>The Challenge:</strong> Prevent LPs from being farmed when traders time certainty and extract guaranteed outcomes.</p>

          <h3>13.2 Dual-Price System</h3>
          <p>Bento uses two distinct prices to protect LPs while enabling trading:</p>

          <ul>
            <li><strong>Oracle Price:</strong> External reference from Polymarket/Kalshi, used for PnL calculation and liquidations</li>
            <li><strong>Execution Price:</strong> Oracle price + dynamic spreads, used for actual trade fills</li>
          </ul>

          <p>This separation prevents manipulation while protecting LPs from timing attacks and certainty farming.</p>
        </section>

        {/* Two-Price Simulator */}
        <section id="pricing-simulator" className="not-prose my-16">
          <h2 className="text-3xl font-bold mb-6">Two-Price System Simulator</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Explore how dynamic spreads adjust based on utilization, skew, certainty, and order size.
            Different compartments have different spread parameters based on their risk profiles.
          </p>
          <Suspense fallback={<div className="h-96 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />}>
            <TwoPriceSimulator />
          </Suspense>
        </section>

        {/* Dynamic Leverage */}
        <section id="dynamic-leverage" className="mb-16">
          <h2>14. Dynamic Leverage Policy</h2>

          <h3>14.1 Maximum Leverage Formula</h3>
          <pre><code>L(p,t) = min(L_max, L_max × f_prob(p) × f_time(t))</code></pre>

          <p>Where:</p>
          <ul>
            <li>L_max = Maximum leverage for compartment (30x for Tier 1)</li>
            <li>f_prob(p) = Probability decay factor</li>
            <li>f_time(t) = Time decay factor</li>
          </ul>

          <h3>14.2 Preventing Late-Stage Farming</h3>
          <p>To protect LPs from traders who enter positions at 95% certainty, Bento implements dynamic leverage reduction:</p>

          <ul>
            <li><strong>Probability Decay:</strong> Leverage reduces when outcomes become too certain (&lt;30% or &gt;70%)</li>
            <li><strong>Time Decay:</strong> Leverage reduces as expiry approaches within the decay band</li>
            <li><strong>Combined Effect:</strong> Maximum leverage = L_max × f_prob(p) × f_time(t)</li>
          </ul>
        </section>

        {/* Leverage Decay Visualizer */}
        <section id="leverage-simulator" className="not-prose my-16">
          <h2 className="text-3xl font-bold mb-6">Dynamic Leverage Calculator</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            See how allowed leverage changes based on market probability and time to expiry. This prevents
            "free money" trades at high certainty or near expiration.
          </p>
          <Suspense fallback={<div className="h-96 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />}>
            <LeverageDecayVisualizer />
          </Suspense>
        </section>

        {/* Interest Rate Curve */}
        <section className="not-prose my-16">
          <h2 className="text-3xl font-bold mb-6">Dynamic Interest Rates</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Borrow rates increase exponentially with utilization, creating natural circuit breakers.
            Different tiers have different rate curves based on their risk characteristics.
          </p>
          <InterestRateCurveECharts />
        </section>

        {/* Risk Management */}
        <section id="risk" className="mb-16">
          <h2>15. Liquidations, Risk Management, and Circuit Breakers</h2>

          <h3>15.1 Cascade-Proof Liquidations</h3>
          <p>
            Unlike traditional orderbook models where liquidations slam through thin books triggering chain reactions,
            Bento liquidations settle directly with the COMB pool at oracle-driven TWAP prices. This eliminates:
          </p>

          <ul>
            <li>Market impact from large liquidations</li>
            <li>Cascade triggers from forced selling</li>
            <li>Single point of failure risks</li>
            <li>Panic-driven price discovery</li>
          </ul>

          <h3>15.2 Auto-Deleveraging (ADL)</h3>
          <p>
            When compartment utilization exceeds safety thresholds, ADL automatically reduces the highest-risk positions:
          </p>

          <ul>
            <li>Highest leverage positions close first (30x before 10x)</li>
            <li>Most one-sided exposures get priority</li>
            <li>Newest positions (late entrants) close before early positions</li>
            <li>ADL is compartment-specific - Politics can deleverage while Sports continues normally</li>
          </ul>

          <h3>15.3 Circuit Breakers</h3>
          <p>
            Automatic trading halts on rapid probability movements prevent "99% certainty aping" when outcomes
            become locked. Different tiers have different sensitivity thresholds based on their volatility characteristics.
          </p>
        </section>

        {/* Revenue Model */}
        <section id="economics" className="mb-16">
          <h2>16. Revenue Model and Token Economy</h2>

          <h3>16.1 Fee Structure</h3>
          <p>Bento captures value through multiple fee streams:</p>

          <ul>
            <li><strong>Social Layer:</strong> 0.3% on entity token swaps, 0.7% on market resolution (losers)</li>
            <li><strong>Leverage Layer:</strong> 5-80% dynamic borrow APR, 0.15% open/close fees, 1% liquidation penalty</li>
          </ul>


          <h3>16.2 Revenue Distribution</h3>
          <ul>
            <li><strong>60% → Liquidity Providers:</strong> Base yield from borrow APR, trading fees share, liquidation surplus</li>
            <li><strong>25% → Protocol Treasury:</strong> Development, marketing, operations</li>
            <li><strong>15% → Insurance Fund:</strong> Compartment backstop, oracle failures, black swan events</li>
          </ul>

          {/* Visual 19 - Revenue Allocation */}
          <div className="not-prose my-8">
            <RevenueAllocationClient />
          </div>

          <h3>16.3 Creator Participation Economics</h3>
          <p>
            <strong>Potential Creator Revenue:</strong> Assuming sustained volume growth, active creators managing high-liquidity markets may generate material fee income. Revenue scales with number of markets created, average volume per market, and fee tier. Curator fees accrue proportionally across all markets within managed categories.
          </p>
          <p>
            <strong>Note:</strong> Actual creator earnings depend on: market participation rates, competitive dynamics among creators, and overall platform volume - which remain uncertain pre-launch.
          </p>

          <div className="overflow-x-auto not-prose my-6">
            <h4 className="text-lg font-bold mb-3">Illustrative Economics Scenario</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3"><strong>Assumption:</strong> Considering a TVL of $15M at 20% utilization - 3M net OI and 5M Daily volume. <strong>Caveat:</strong> Actual market share, volume, and fee realization may differ materially.</p>
            <table>
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Daily</th>
                  <th>Monthly</th>
                  <th>Annual</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Volume</td>
                  <td>$5M</td>
                  <td>$150M</td>
                  <td>$1.8B</td>
                </tr>
                <tr>
                  <td>Borrow Fees (on 3M utilisation)</td>
                  <td>$1,400</td>
                  <td>$42,000</td>
                  <td>$510,000</td>
                </tr>
                <tr>
                  <td>Trading Fees (0.2% avg)</td>
                  <td>$10,000</td>
                  <td>$300,000</td>
                  <td>$3,650,000</td>
                </tr>
                <tr>
                  <td>Total Revenue</td>
                  <td>$11,400</td>
                  <td>$342,000</td>
                  <td>$4.16M</td>
                </tr>
                <tr>
                  <td>LP Distribution (60%)</td>
                  <td>$6,840</td>
                  <td>$205,200</td>
                  <td>$2.496M</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
              <strong>LP Returns (Illustrative):</strong> With $15M TVL, LP distribution = 60%, resulting in Net APR ~ 30% (before accounting for trader PnL).
              <br/><strong>Disclaimers:</strong> (1) Actual APY depends on realized fee revenue, utilization rates, and trader win/loss outcomes; (2) LP returns may be negative if trader PnL is substantially positive; (3) These projections should not be construed as investment advice or guaranteed returns.
            </p>
          </div>
        </section>

        {/* Conclusion */}
        <section id="conclusion" className="mb-16">
          <h2>17. Summary</h2>
          <p>
            Bento addresses structural limitations in current prediction market infrastructure by integrating social market creation with compartmentalized leverage provision. The architecture aims to enable:
          </p>

          <ul>
            <li>Permissionless market creation for long-tail narratives with verifiable outcomes</li>
            <li>Revenue sharing mechanisms that incentivize high-quality market curation and creation</li>
            <li>Isolated liquidity compartments that prevent cross-category risk contagion</li>
            <li>Leverage access calibrated to market quality and category volatility characteristics</li>
          </ul>

          <p>
            The dual-layer design separates social prediction activity from leveraged trading capital, while compartmentalization isolates LP risk by category. Oracle-based pricing and settlement reduce manipulation surface area relative to internal orderbook models. Dynamic risk parameters (leverage caps, circuit breakers, ADL) provide category-specific protections against binary event gap risk.
          </p>

          <p>
            <strong>Forward-Looking Statement:</strong> System performance depends on: participant adoption, oracle reliability, appropriate risk parameter calibration, and market dynamics that remain uncertain pre-launch. The architecture presented represents design intent; actual implementation and outcomes may differ.
          </p>
        </section>
      </article>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
        <div className="container mx-auto px-4 flex justify-center">
        </div>
      </footer>
    </div>
  );
}

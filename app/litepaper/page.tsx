import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TwoPriceSimulator } from '@/components/simulators/TwoPriceSimulator';
import { COMBPoolSimulator } from '@/components/simulators/COMBPoolSimulator';
import { LeverageDecayVisualizer } from '@/components/simulators/LeverageDecayVisualizer';
import { FeeProjectionSimulator } from '@/components/simulators/FeeProjectionSimulator';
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
            <h3 className="text-xl font-bold mb-3">1.2 Why It Matters</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Long-tail narratives don't fit orderbooks or generic AMMs. Bento scales them with:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Isolated LP compartments</strong> - Risk doesn't spread between categories</li>
              <li><strong>Oracle-tethered PnL & liquidations</strong> - External pricing prevents manipulation</li>
              <li><strong>Programmable fees/guardrails</strong> - Dynamic protection during crowd events</li>
            </ol>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3">1.3 How It Works</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Creation:</strong> Curators/creators list markets (e.g., "Will Ferrari finish double-podium at Monza?") or launch entity tokens.</li>
              <li><strong>Pricing:</strong> Entries/exits fill at an execution price that includes spreads & stress premiums; PnL/liquidations use an oracle TWAP mark.</li>
              <li><strong>Risk Engine:</strong> The COMB Pool allocates LP USDC across compartments; parameters (leverage caps, maintenance, ADL, circuit breakers) are per-compartment.</li>
              <li><strong>Settlement:</strong> Fast settle from primary oracles; disputes use a bounded, bond-backed process with fallback tiers.</li>
            </ul>
          </div>

          <div className="overflow-x-auto">
            <h3 className="text-xl font-bold mb-3">1.4 Who Benefits</h3>
            <table>
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Benefit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Traders</td>
                  <td>Clean leverage on narratives with transparent liquidation logic</td>
                </tr>
                <tr>
                  <td>Creators/Curators</td>
                  <td>Earn fee shares from market flow</td>
                </tr>
                <tr>
                  <td>LPs</td>
                  <td>Compartmentalized exposure with policy-driven protections</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Abstract */}
        <section id="abstract" className="mb-16">
          <h2>2. Abstract</h2>
          <p>
            Bento is a social-native prediction and trading protocol that enables two core functions within a single application:
          </p>

          <h3>2.1 Express Conviction Socially</h3>
          <p>
            Anyone can create, trade, and stake markets around narratives they care about:
          </p>
          <ul>
            <li>Athletes, teams, politicians, creators</li>
            <li>Tech events, cultural moments</li>
            <li>Corporate earnings, macro announcements</li>
          </ul>
          <p>
            These <strong>Narrative Markets</strong> are fast, <strong>permissionless</strong>, and feel like a social product, not an institutional exchange. Markets settle as events occur.
          </p>

          <h3>2.2 Put Serious Size Behind Conviction</h3>
          <p>
            High-signal markets are elevated to <strong>leveraged prediction markets</strong>. Users can:
          </p>
          <ul>
            <li>Post collateral and choose YES or NO</li>
            <li>Select leverage (up to 30x in the safest tiers)</li>
            <li>Open positions that behave like perpetual exposure to narratives</li>
          </ul>
          <p>
            The notional above posted collateral is borrowed from the <strong>COMB Pool</strong> - a margin engine that acts as counterparty similar to perpetual DEXs, but with critical differences:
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

          <h3>2.3 Why This Dual Structure Matters</h3>
          <p><strong>Current Market Failures:</strong></p>
          <ul>
            <li>Prediction markets today split between fun social speculation (no size) and serious financial speculation (no culture)</li>
            <li>Orderbook-based leveraged prediction markets require expensive per-market liquidity</li>
            <li>Single-pool lending models (CDP style) concentrate systemic risk unacceptably for narrative markets where information can reprice outcomes from 20% to 99% instantly</li>
          </ul>

          <p><strong>Bento's Solution:</strong></p>
          <ul>
            <li><strong>Permissionless Creation:</strong> Socially viral market creation with incentive loops for Curators, Creators, and Traders</li>
            <li><strong>Compartmentalized Liquidity:</strong> COMB pool underwrites leveraged narratives while isolating blowups</li>
            <li><strong>External Oracle Pricing:</strong> Leverage from established venues (Polymarket/Kalshi) without bootstrapping orderbook liquidity</li>
          </ul>

          <p>This architecture unifies: Culture, Social coordination, Financially meaningful leverage, and Compartment/Vertical risk management.</p>
        </section>

        {/* Why Bento Exists */}
        <section id="why" className="mb-16">
          <h2>3. Why Bento Exists</h2>

          <h3>3.1 Prediction Markets Today Are Incomplete</h3>
          <p>
            The current wave of prediction platforms proved that markets can be better at aggregating truth than pundits, pollsters, or sentiment snapshots. The idea is simple: a price is a live consensus probability. And that price incorporates local, private, distributed information that no single expert has.
          </p>
          <p>
            But even as prediction markets have exploded in volume and cultural visibility, they still mostly cover: Presidential elections, Headline economic releases, Major sports outcomes, and Certain high-profile corporate or geopolitical events.
          </p>
          <p>
            What's missing is everything else. Most of what people actually argue about or obsess over never shows up in traditional prediction markets, because those platforms don't scale down to millions of micro-moments.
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

          <h3>3.2 Social Coordination Already Is a Market - It's Just Off-Chain</h3>
          <p>
            Group chats, crypto Twitter, Telegram alpha circles, fan servers, esports Discords, political meme channels - these places run on "called it first" energy. Users already bet reputationally on the future. They're already staking status. But they're not staking capital in a structured way, they're not getting paid for being early, and there's no permanent liquid representation of their conviction/belief.
          </p>
          <p>
            Bento's first layer solves that. It lets communities mint and trade Narratives like they already talk. It lets creators spin up markets instantly. It gives fans and degenerates alike an actual instrument for "I believe this will happen."
          </p>

          <h3>3.3 But Conviction Alone Doesn't Convert Into Real Money</h3>
          <p>
            Here's the second problem: even on the best social prediction rails, you're usually playing with 1x exposure.
          </p>
          <p>
            If you "knew" something before the world did - a transfer rumor, an injury, an upcoming partnership etc, you can't meaningfully lever that information. You can't turn a $100 thesis into a $10,000 PnL unless you go to a completely different class of venue (something like Perps or meme coins).
          </p>
          <p>
            So the people with the sharpest intuition can't monetize it at scale. They can only farm social clout.
          </p>
          <p>
            Bento's second layer solves that. It takes the highest-signal narratives, especially those with strong, objective, externally priced probability feeds and gives traders margin access to them, at real size.
          </p>

          <h3>3.4 Untapped Opportunity</h3>
          <p>
            The data shows massive untapped potential for prediction markets across YouTube, Reddit, and other social platforms. These opportunities represent narratives with proven engagement but no structured betting infrastructure.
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
          <h2>4. Core Design Philosophy</h2>
          <p>Bento is built around four principles:</p>

          <ol>
            <li>
              <strong>Prediction is social first, financial second.</strong> People don't start forecasting because they love derivatives math. They start because they care about specific narratives (a driver, a party, a token, a brand, a rivalry, an ego story). So Bento's interface, and its economics, put social creation and narrative identity first.
            </li>
            <li>
              <strong>Leverage is for serious conviction, not casual guessing.</strong> Once a narrative is proven to have sustained interest, identifiable resolution criteria, and an objective pricing reference from external markets, it graduates into the leveraged layer. If you're right early and you're willing to post margin you get paid like a real trader.
            </li>
            <li>
              <strong>LP capital must be protected, compartmentalized, and yield-bearing.</strong> Liquidity providers shouldn't be volunteering to be "the house" for the entire internet's chaos with no brakes. Bento's COMB pool splits liquidity into thematic compartments (sports, politics, crypto, tech/earnings, culture, macro, etc.), each with its own utilization caps, interest curve, and emergency kill switches (risk management). Losses in "politics" should never be allowed to drain "sports."
            </li>
            <li>
              <strong>Risk must be automated, transparent, and local.</strong> Instead of pretending events will move smoothly like BTC/USD candles, Bento assumes reality: binary narratives gap. Therefore the system needs liquidation logic that can close exposure without blowing up the entire book, and governance that can throttle one compartment without freezing the rest.
            </li>
          </ol>
        </section>

        {/* System Overview */}
        <section id="system-overview" className="mb-16">
          <h2>5. System Overview</h2>
          <p>Bento is a two-engine protocol presented in a single app.</p>

          <h3>5.1 Two Engines, One App</h3>

          <div className="grid md:grid-cols-2 gap-6 not-prose my-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
              <h4 className="text-lg font-bold mb-3">SOCIAL LAYER</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• Permissionless market creation</li>
                <li>• Community-scale predictions (Duels)</li>
                <li>• Entity tokens tied to people/teams/entities</li>
                <li>• Rapid resolution via AI-augmented oracle</li>
                <li>• Creator/Curator/Trader incentives</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6">
              <h4 className="text-lg font-bold mb-3">LEVERAGE LAYER</h4>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• Margin-based trading on selected narratives</li>
                <li>• YES/NO exposure with up to 30x leverage</li>
                <li>• Collateral from trader + COMB pool borrowing</li>
                <li>• Oracle pricing from Polymarket/Kalshi</li>
                <li>• Automated liquidation at compartment level</li>
              </ul>
            </div>
          </div>

          <p>
            These engines share user identity, market surfacing, reputation systems, and UI.
            But they <strong>do not share solvency</strong>. A glitch in the social layer doesn't wipe out liquidity in the leveraged layer. A volatility shock in leverage (e.g., "Candidate drops out") doesn't freeze social market creation.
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
          <h2>6. Social Trading Engine</h2>

          <div className="overflow-x-auto not-prose my-6">
            <h3 className="text-xl font-bold mb-3">6.1 Roles</h3>
            <table>
              <thead>
                <tr>
                  <th>Role</th>
                  <th>What they do</th>
                  <th>How they earn</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Curators</strong> ("League Architects")</td>
                  <td>Own/manage a league (UFC, F1, Premier League, Elections, etc.), maintain entity lists and standards</td>
                  <td>Share of fees across all the markets created in their league</td>
                </tr>
                <tr>
                  <td><strong>Creators</strong> ("Market Architects")</td>
                  <td>Propose specific markets, define resolution criteria and expiry</td>
                  <td>Creator fee on volume in their markets</td>
                </tr>
                <tr>
                  <td><strong>Traders</strong></td>
                  <td>Back entities (long-term) and enter duels (short-term)</td>
                  <td>PnL from markets + entity token gains</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Curators stake to win league rights and are rewarded like franchise owners: they keep the league active and high-signal. Creators get paid for launching clean, verifiable markets that people actually trade.
          </p>

          <h3>6.2 Entity Tokens</h3>
          <p>Each key entity (driver, team, politician, creator, etc.) has an <strong>Entity Token</strong>:</p>
          <ul>
            <li>ERC-20 style asset</li>
            <li>Backed by a USDC pool</li>
            <li>Minted via auction or swaps; traded on secondary markets</li>
          </ul>
          <p>Over time, Entity Token charts become <strong>price feeds for narrative belief</strong> ("I've been long this driver all season").</p>

          <h3>6.3 Market Types</h3>
          <ol>
            <li>
              <strong>Binary Prediction Markets (YES/NO)</strong>
              <ul>
                <li>Example: "Will Player X score ≥2 goals in tonight's match?"</li>
                <li>YES stakes entity tokens; NO stakes USDC</li>
                <li>Losing side's value flows to winners</li>
              </ul>
            </li>
            <li>
              <strong>Versus Markets (Entity vs Entity)</strong>
              <ul>
                <li>Example: "Team X vs Team Y – who performs better this week?"</li>
                <li>Users back X-tokens or Y-tokens; losing side is unwound and value flows to winners</li>
              </ul>
            </li>
            <li>
              <strong>Continuous / Range Markets (Distribution)</strong>
              <ul>
                <li>Example: "Where will ETH close on Dec 31?" with discrete price buckets</li>
                <li>Users allocate across ranges; winning bucket receives pooled stake from others</li>
              </ul>
            </li>
          </ol>
          <p>These three cover most real-world betting patterns: <strong>simple statements, head-to-head matchups, and distributions</strong>.</p>

          {/* Visual 4 - Market Types Breakdown */}
          <div className="not-prose my-8">
            <MarketTypesTreeECharts />
          </div>
        </section>

        {/* Entity Tokens and Market Mechanics */}
        <section id="entity-tokens" className="mb-16">
          <h2>7. Entity Tokens and Market Mechanics</h2>

          <h3>7.1 Token Structure</h3>
          <p>Each entity (driver, team, athlete, fighter) has its own dedicated ERC-20 token with the following parameters:</p>
          <ul>
            <li><strong>Max Supply:</strong> 1,000,000,000 tokens</li>
            <li><strong>Initial Circulating Supply:</strong> 50,000,000 tokens (5%)</li>
            <li><strong>Locked Supply:</strong> 950,000,000 tokens (95%)</li>
          </ul>
          <p>
            When an Entity Token is launched, the initial 5% supply is sold via an auction at a total valuation of 10,000 USDC, implying a fully diluted valuation (FDV) of 200,000 USD. The 10,000 USDC raised from the auction is then added as initial liquidity to a Uniswap v4 pool to support trading.
          </p>
          <p>
            The remaining 95% of the supply is locked for 7 days (1 week). After the lock period ends, this supply is gradually introduced into circulation and used to incentivize users.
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
          <h2>9. Why Leverage Is Necessary</h2>

          <h3>9.1 Social Conviction Without Leverage Is Capped</h3>
          <p>If you genuinely believe in a narrative:</p>
          <ul>
            <li>"this player will break out,"</li>
            <li>"this minister will resign next week,"</li>
            <li>"this token will list,"</li>
          </ul>
          <p>you want to express that view with <strong>meaningful notional</strong>, not just a $10 side bet.</p>

          <p>Today:</p>
          <ul>
            <li>In <strong>crypto perps</strong>, you can 50× SOL in a few clicks.</li>
            <li>In <strong>sports betting</strong>, you are typically stuck at 1× and constrained by book limits.</li>
            <li>In most <strong>prediction markets</strong>, you are not only capped at 1×, but the market you want often doesn't even exist.</li>
          </ul>
          <p>This creates a structural problem: <strong>alpha is trapped</strong>.</p>

          <h3>9.2 Culture Is the Largest Asset Class Without Proper Leverage</h3>
          <p>Users already take leveraged risk across BTC, ETH, oil, FX, and equities.</p>
          <p>But the topics that dominate human attention are:</p>
          <ul>
            <li>drama and storylines, matchups and rivalries</li>
            <li>elections and polls, firings and resignations</li>
            <li>injuries and comebacks, breakout seasons</li>
            <li>funding announcements, leadership changes</li>
            <li>scandals and their outcomes</li>
          </ul>
          <p>
            This <strong>culture layer</strong> is where attention, information, and edge concentrate. Yet there is <strong>no scalable, permissionless, on-chain leverage market</strong> for this layer.
          </p>

        </section>

        {/* Why Traditional Models Fail */}
        <section id="traditional-fail" className="mb-16">
          <h2>10. Why Traditional Leverage Models Fail</h2>

          <h3>10.1 The Orderbook Approach</h3>
          <p><strong>How it works in theory:</strong> List every narrative as a perpetual contract. Traders post bids/asks, match orders.</p>

          <p><strong>Why it fails for narrative markets:</strong></p>

          <p><strong>1. Liquidity Fragmentation</strong></p>
          <ul>
            <li>BTC/USD needs one orderbook</li>
            <li>Narratives need thousands: "Will CEO resign?", "Will player score?", "Will bill pass?"</li>
            <li>Market makers can't maintain 500+ books daily</li>
            <li>Result: Wide spreads or no quotes at all</li>
          </ul>

          <p><strong>2. Unhedgeable Inventory Risk</strong></p>
          <ul>
            <li>Crypto MM hedges SOL exposure across venues instantly</li>
            <li>Narrative MM can't hedge "Will politician withdraw by Friday?"</li>
            <li>Every 30x position = unhedgeable tail risk</li>
            <li>Result: MMs either refuse to quote or charge prohibitive spreads</li>
          </ul>

          <p><strong>3. Cascade Liquidations</strong></p>
          <ul>
            <li>Thin books + binary outcomes = disaster</li>
            <li>Single liquidation triggers chain reaction</li>
            <li>Probability can gap from 20% → 95% on one news leak</li>
            <li>Result: Complete book collapse in seconds</li>
          </ul>

          <h3>10.2 The Single Pool Approach (CDP Model)</h3>
          <p><strong>How it works in theory:</strong> One USDC pool backs all markets. Traders borrow, pool takes other side.</p>

          <p><strong>Why it fails for diverse narratives:</strong></p>

          <p><strong>1. Correlated Systemic Risk</strong></p>
          <ul>
            <li>Single pool exposed to all categories simultaneously</li>
            <li>Politics disaster + sports upset + tech leak = pool liquidation</li>
            <li>No firebreaks between risk types</li>
            <li>Result: One bad night nukes entire protocol</li>
          </ul>

          <p><strong>2. No Risk Differentiation</strong></p>
          <ul>
            <li>Politics: Can gap 5% → 90% on single tweet</li>
            <li>Sports: Generally follows expected distributions</li>
            <li>Crypto: 24/7 with deep external liquidity</li>
            <li>Result: Volatile categories poison stable ones</li>
          </ul>

          <p><strong>3. Cross-Subsidization Death Spiral</strong></p>
          <ul>
            <li>Profitable sports constantly pays for unprofitable politics</li>
            <li>Good LPs leave when forced to subsidize bad risks</li>
            <li>Only risk-seekers remain</li>
            <li>Result: Race to the bottom in LP quality</li>
          </ul>

          <p><strong>4. No Recovery Mechanism</strong></p>
          <ul>
            <li>Major drawdown = system freeze</li>
            <li>Options: Dilute LPs, halt withdrawals, or die</li>
            <li>No gradual healing possible</li>
            <li>Result: Single bad event kills protocol</li>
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

          <h3>12.2 Why Compartmentalization Matters</h3>
          <p>
            Traditional single-pool models concentrate systemic risk unacceptably for narrative markets where information
            can reprice outcomes from 20% to 99% instantly. Bento's compartmentalized approach ensures that:
          </p>

          <ul>
            <li>Sports disasters don't affect Politics liquidity</li>
            <li>Each vertical has appropriate risk controls</li>
            <li>LPs get diversified but isolated exposure</li>
            <li>One bad night cannot nuke the entire protocol</li>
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

          <h3>16.3 Creator Economy</h3>
          <p>
            Top creators can earn significant income from market volume. Elite creators managing 200 high-volume
            markets can generate over $100,000 monthly. Curators of major leagues (like NFL or Premier League)
            earn proportional fees from all markets in their vertical.
          </p>

          <div className="overflow-x-auto not-prose my-6">
            <h4 className="text-lg font-bold mb-3">Projected Economics</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Based on capturing 0.5% of Polymarket's $1B weekly volume:</p>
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
                  <td>$7M</td>
                  <td>$210M</td>
                  <td>$2.56B</td>
                </tr>
                <tr>
                  <td>Borrow Fees (15% avg)</td>
                  <td>$75k</td>
                  <td>$2.25M</td>
                  <td>$27.4M</td>
                </tr>
                <tr>
                  <td>Trading Fees (0.3% avg)</td>
                  <td>$21k</td>
                  <td>$630k</td>
                  <td>$7.7M</td>
                </tr>
                <tr>
                  <td>Total Revenue</td>
                  <td>$96k</td>
                  <td>$2.88M</td>
                  <td>$35M</td>
                </tr>
                <tr>
                  <td>LP Distribution (60%)</td>
                  <td>$57.6k</td>
                  <td>$1.73M</td>
                  <td>$21M</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3"><strong>LP Returns:</strong> With $100M TVL, LPs earn ~20% base APY before trader losses</p>
          </div>

          {/* Fee Projection Simulator */}
          <div className="not-prose my-8">
            <FeeProjectionSimulator />
          </div>
        </section>

        {/* Conclusion */}
        <section id="conclusion" className="mb-16">
          <h2>17. Conclusion</h2>
          <p>
            Bento transforms prediction markets from static betting into a dynamic ecosystem where:
          </p>

          <ul>
            <li>Social meets leverage in one seamless experience</li>
            <li>Creators earn from quality content</li>
            <li>LPs profit from sustainable yield</li>
            <li>Traders access culture with real leverage</li>
          </ul>

          <p>
            The dual-layer architecture, compartmentalized risk, and aligned incentives create a flywheel that
            benefits all participants while protecting the system from cascade failures that plague traditional platforms.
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

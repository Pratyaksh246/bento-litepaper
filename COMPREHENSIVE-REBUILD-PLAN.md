# Comprehensive Litepaper Rebuild - Action Plan

## Current Status
- ✅ API updated to: `https://bento-pratyaksh-app.vercel.app`
- ⚠️ Only ~20% of original content present (need 46,817 characters total)
- ⚠️ LMSR Simulator still present (needs removal)
- ⚠️ Design doesn't match home.html/home.css specifications
- ⚠️ Missing tables, formulas, and detailed sections

## Required Changes

### 1. Content Addition (CRITICAL)
**Current**: ~10,000 characters
**Required**: 46,817 characters (6,000+ words)

**Missing Sections**:
- Complete Entity Tokens section with token structure details
- Full Market Types table with all 4 types (Binary, Versus, Range, Fantasy)
- Pricing & Liquidity section with LMSR formulas
- Complete Resolution Flow with 3-step process
- Incentive Structure table
- Complete Leverage sections with examples
- Traditional Models Failure analysis
- COMB Pool detailed mechanics
- Compartment Allocation Framework with BAS scoring
- Complete Risk Management section
- All liquidation mathematics examples
- Complete Pricing Framework with spread formulas
- Full Revenue Model tables
- Creator Economy tables with earning projections
- Conclusion section

### 2. Design Updates (HIGH PRIORITY)
**From home.css**:
- Base font size: 10px (currently using responsive prose)
- Font family: Inter (currently using default)
- Heading sizes: H1: 32px, H2: 24px, H3: 18px
- Colors: #f8f8f8 background, rgba(0,0,0,0.88) text
- Border radius: 12px for cards
- Proper table styling with borders

### 3. Remove LMSR Simulator
**Files to modify**:
- `/app/litepaper/page.tsx` - Remove import and component
- `/app/page.tsx` - Remove from features list
- `/components/simulators/LMSRVisualizer.tsx` - Can delete

### 4. API Integration (COMPLETED ✅)
- Base URL updated to: `https://bento-pratyaksh-app.vercel.app/api`

## Implementation Approach

Due to the extensive scope (adding 36,000+ characters of content), here's the recommended approach:

### Option 1: Manual Content Addition (Recommended for accuracy)
1. Read through entire markdown document section by section
2. Convert each section to proper React/TypeScript component
3. Add all tables using proper HTML table syntax
4. Include all formulas using code blocks or math rendering
5. Test each section as you add it

### Option 2: Automated Content Conversion (Faster but needs review)
1. Use a markdown-to-React converter
2. Review and fix all tables and formulas manually
3. Apply proper styling
4. Test thoroughly

## Detailed Content Checklist

### Sections to Add (in order):

- [ ] **Section 1-2**: TL;DR and Abstract (PARTIAL - need expansion)
- [ ] **Section 2**: Why Bento Exists - Complete with category table
- [ ] **Section 3**: Core Design Philosophy (MISSING)
- [ ] **Section 4**: System Overview - Two Engines diagram
- [ ] **Section 5**: Competitive Matrix table (MISSING)
- [ ] **Section 6**: Social Trading Engine
  - [ ] Roles table
  - [ ] Entity Tokens structure (Max supply, circulating, etc.)
  - [ ] Market Types table (Binary, Versus, Range, Fantasy)
- [ ] **Section 7**: Pricing, Liquidity, Resolution
  - [ ] LMSR Pricing formulas
  - [ ] Resolution Flow (3 steps)
  - [ ] Incentive Structure table
  - [ ] Anti-griefing safeguards
- [ ] **Section 8**: Why Leverage Is Necessary
- [ ] **Section 9**: Why Traditional Models Fail
  - [ ] Orderbook approach problems
  - [ ] Single Pool approach problems
  - [ ] Solution table
- [ ] **Section 10**: Leveraged Prediction Markets
  - [ ] Opening position walkthrough
  - [ ] Mark-to-Market mechanics
  - [ ] Maintenance margin table
  - [ ] Liquidation mathematics example
  - [ ] No-Cascade explanation
- [ ] **Section 11**: The COMB Pool
  - [ ] Compartment allocation table
  - [ ] Dynamic interest rates table
  - [ ] ADL triggers table
  - [ ] 72-Hour rebalancing example
- [ ] **Section 12**: Compartment Allocation Framework
  - [ ] BAS Score explanation
  - [ ] Current compartment scores table
  - [ ] Tier system impact table
  - [ ] Dynamic interest rate curves table
  - [ ] Real volume allocation table
- [ ] **Section 13**: Liquidations & Risk Management
  - [ ] Cascade-Proof table comparison
  - [ ] Tiered margin requirements table
  - [ ] ADL Protection table
  - [ ] Circuit Breaker thresholds table
  - [ ] Compartment Isolation Matrix
- [ ] **Section 14-15**: Pricing Framework
  - [ ] Dual-Price System table
  - [ ] Spread Components formulas
  - [ ] Spread Weight Matrix table
  - [ ] Dynamic Leverage Policy formulas
  - [ ] Leverage examples table
  - [ ] LP Protection mechanisms table
  - [ ] High Certainty Lockdown table
  - [ ] Complete example calculations
- [ ] **Section 16**: User Experience (MISSING)
- [ ] **Section 17**: Revenue Model
  - [ ] Fee Structure table
  - [ ] Revenue Distribution breakdown
  - [ ] Stakeholder Incentive table
  - [ ] Projected Economics table
  - [ ] Creator Economy table
  - [ ] Curator Economics table
- [ ] **Conclusion**: Final summary

## Formulas to Include

1. LMSR Cost Function: `C(q) = b × ln(exp(q_yes/b) + exp(q_no/b))`
2. YES Price: `P(YES) = exp(q_yes/b) / (exp(q_yes/b) + exp(q_no/b))`
3. Spread Calculations:
   - `Total_Spread = Base + Utilization + Skew + Certainty + Size`
   - `Util_Spread = Weight × (Utilization - 0.50)²`
   - `Certainty_Spread = Weight × (P - 0.70)²`
4. Leverage: `L(p,t) = min(L_max, L_max × f_prob(p) × f_time(t))`
5. Probability Decay: `f_prob(p) = 0.05 + 0.95(1 - |2p - 1|)`
6. Time Decay: `f_time(t) = 0.05 + 0.95(t/d)`

## Tables to Include

Total tables needed: **25+**

Examples:
- Category Distribution (Politics 47.26%, Sports 34.88%, etc.)
- Competitive Matrix (7 columns × 8 platforms)
- Market Types (4 types with descriptions)
- Resolution tiers table
- Incentive outcomes table
- Risk tier parameters
- Liquidation example calculations
- Many more...

## Next Steps

1. **Immediate**: I can start creating the comprehensive content file
2. **Then**: Update all styling to match home.css specifications
3. **Finally**: Remove LMSR, test, and deploy

**Estimated Time**: This is a 4-6 hour rebuild to do properly with all content, tables, and formulas.

**Question**: Would you like me to:
A) Start building the complete litepaper section by section right now?
B) Create a script to automate the markdown conversion?
C) Focus on specific high-priority sections first?

Please advise how you'd like to proceed.

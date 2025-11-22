# Bento Markets Analytics - Design System

Complete CSS design system used in the Bento Markets Analytics Dashboard.

## Table of Contents
1. [Typography](#typography)
2. [Colors](#colors)
3. [Layout](#layout)
4. [Components](#components)
5. [Utilities](#utilities)
6. [Responsive Design](#responsive-design)

---

## Typography

### Font Family
```css
font-family: 'Inter', sans-serif;
```

**Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Font Sizes
```css
/* Base */
body: 12px

/* Headings */
.page-title: 20px (weight: 600)
.section-title: 14px (weight: 600)
.chart-title: 13px (weight: 600)
.logo-title: 20px (weight: 700)

/* Stats */
.stat-value: 22px (weight: 600)
.stat-label: 11px

/* Navigation */
.nav-label: 10px (weight: 600, uppercase, letter-spacing: 0.05em)
.nav-item: 12px

/* Tables */
.data-table: 11px

/* Misc */
.page-subtitle: 12px
.chart-subtitle: 11px
.domain-badge: 10px (weight: 500)
.tab: 11px
```

### Font Weights
- Light: 300
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

---

## Colors

### Base Colors
```css
/* Background */
--bg-primary: #f8f8f8;
--bg-white: #fff;

/* Text */
--text-primary: rgba(0, 0, 0, 0.88);
--text-secondary: rgba(0, 0, 0, 0.65);
--text-tertiary: rgba(0, 0, 0, 0.45);

/* Borders */
--border-light: rgba(0, 0, 0, 0.06);
--border-medium: rgba(0, 0, 0, 0.08);
--border-strong: rgba(0, 0, 0, 0.1);

/* Interactive */
--hover-bg: rgba(0, 0, 0, 0.04);
--active-bg: rgba(0, 0, 0, 0.08);
--active-strong: rgba(0, 0, 0, 0.88);
```

### Semantic Colors
```css
/* States */
--hover: rgba(0, 0, 0, 0.02);  /* Table row hover */
--selected: rgba(0, 0, 0, 0.04); /* Tab default */
--active: rgba(0, 0, 0, 0.88);   /* Active tab */
```

---

## Layout

### App Container
```css
.app-container {
    display: flex;
    min-height: 100vh;
}
```

### Sidebar
```css
.sidebar {
    width: 240px;
    background: #fff;
    border-right: 1px solid rgba(0, 0, 0, 0.08);
    padding: 16px 0;
    position: fixed;
    height: 100vh;
    overflow-y: auto;
}
```

### Main Content
```css
.main-content {
    flex: 1;
    margin-left: 240px;
    padding: 20px;
}
```

### Grid Systems

#### Stats Grid (5 columns)
```css
.stats-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
    margin-bottom: 20px;
}
```

#### Chart Grid (2 columns)
```css
.chart-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 20px;
}
```

---

## Components

### 1. Stat Cards
```css
.stat-card {
    background: #fff;
    border-radius: 10px;
    padding: 16px;
    border: 1px solid rgba(0, 0, 0, 0.08);
}

.stat-label {
    font-size: 11px;
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 6px;
}

.stat-value {
    font-size: 22px;
    font-weight: 600;
}
```

**HTML Example:**
```html
<div class="stat-card">
    <div class="stat-label">Total Volume</div>
    <div class="stat-value">$26.7B</div>
</div>
```

---

### 2. Chart Cards
```css
.chart-card {
    background: #fff;
    border-radius: 10px;
    border: 1px solid rgba(0, 0, 0, 0.08);
}

.chart-card.full-width {
    grid-column: span 2;
}

.chart-card.third-width {
    grid-column: span 1;
}

.chart-header {
    padding: 12px 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.chart-title {
    font-size: 13px;
    font-weight: 600;
}

.chart-subtitle {
    font-size: 11px;
    color: rgba(0, 0, 0, 0.45);
}

.chart-body {
    padding: 12px;
}

.chart-container {
    width: 100%;
    height: 350px;
}

.chart-container.large {
    height: 450px;
}

.chart-container.small {
    height: 280px;
}
```

**HTML Example:**
```html
<div class="chart-card full-width">
    <div class="chart-header">
        <div class="chart-title">Volume Treemap</div>
        <div class="chart-subtitle">Click to drill down</div>
    </div>
    <div class="chart-body">
        <div id="chart" class="chart-container large"></div>
    </div>
</div>
```

---

### 3. Navigation
```css
.logo-section {
    padding: 0 16px 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.logo-title {
    font-size: 20px;
    font-weight: 700;
}

.nav-section {
    padding: 16px;
}

.nav-label {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 8px;
}

.nav-item {
    display: flex;
    align-items: center;
    padding: 8px 10px;
    border-radius: 6px;
    cursor: pointer;
    margin-bottom: 2px;
    color: rgba(0, 0, 0, 0.65);
    text-decoration: none;
    font-size: 12px;
}

.nav-item:hover {
    background: rgba(0, 0, 0, 0.04);
}

.nav-item.active {
    background: rgba(0, 0, 0, 0.08);
    color: rgba(0, 0, 0, 0.88);
    font-weight: 500;
}
```

**HTML Example:**
```html
<nav class="nav-section">
    <div class="nav-label">Overview</div>
    <a href="#overview" class="nav-item active">Dashboard</a>
    <a href="#volume" class="nav-item">Volume Analysis</a>
</nav>
```

---

### 4. Data Tables
```css
.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
}

.data-table th {
    text-align: left;
    padding: 10px 12px;
    background: #f8f8f8;
    font-weight: 600;
    border-bottom: 2px solid rgba(0, 0, 0, 0.1);
}

.data-table td {
    padding: 8px 12px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.data-table tr:hover {
    background: rgba(0, 0, 0, 0.02);
}

.data-table .number {
    text-align: right;
    font-variant-numeric: tabular-nums;
}
```

**HTML Example:**
```html
<table class="data-table">
    <thead>
        <tr>
            <th>Entity</th>
            <th>Domain</th>
            <th class="number">Volume</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Donald Trump</td>
            <td>Politics</td>
            <td class="number">$2.5B</td>
        </tr>
    </tbody>
</table>
```

---

### 5. Tabs
```css
.tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
}

.tab {
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 11px;
    background: rgba(0, 0, 0, 0.04);
    border: none;
}

.tab.active {
    background: rgba(0, 0, 0, 0.88);
    color: #fff;
}
```

**HTML Example:**
```html
<div class="tabs">
    <button class="tab active">All Time</button>
    <button class="tab">Last 30 Days</button>
    <button class="tab">Last 7 Days</button>
</div>
```

---

### 6. Badges
```css
.domain-badge {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 500;
}
```

**HTML Example:**
```html
<span class="domain-badge" style="background: #e3f2fd; color: #1976d2;">Politics</span>
<span class="domain-badge" style="background: #f3e5f5; color: #7b1fa2;">Sports</span>
```

---

### 7. Section Headers
```css
.section-header {
    margin: 24px 0 12px;
    padding-bottom: 6px;
    border-bottom: 2px solid rgba(0, 0, 0, 0.08);
}

.section-title {
    font-size: 14px;
    font-weight: 600;
}
```

**HTML Example:**
```html
<div class="section-header" id="trends">
    <h2 class="section-title">Trends & Time Series</h2>
</div>
```

---

### 8. Page Header
```css
.page-header {
    margin-bottom: 20px;
}

.page-title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 4px;
}

.page-subtitle {
    font-size: 12px;
    color: rgba(0, 0, 0, 0.45);
}
```

**HTML Example:**
```html
<header class="page-header">
    <h1 class="page-title">Market Analytics Dashboard</h1>
    <p class="page-subtitle">62,998 markets | $26.7B volume</p>
</header>
```

---

## Utilities

### Reset
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

### Body
```css
body {
    font-family: 'Inter', sans-serif;
    background: #f8f8f8;
    color: rgba(0, 0, 0, 0.88);
    font-size: 12px;
}
```

---

## Responsive Design

### Breakpoints
- Desktop: > 1200px
- Tablet: 768px - 1200px
- Mobile: < 768px

### Media Queries

#### Tablet (max-width: 1200px)
```css
@media (max-width: 1200px) {
    .chart-grid {
        grid-template-columns: 1fr;
    }

    .chart-card.full-width {
        grid-column: span 1;
    }

    .stats-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}
```

#### Mobile (max-width: 768px)
```css
@media (max-width: 768px) {
    .sidebar {
        display: none;
    }

    .main-content {
        margin-left: 0;
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

---

## Complete CSS

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: #f8f8f8;
    color: rgba(0,0,0,0.88);
    font-size: 12px;
}

.app-container {
    display: flex;
    min-height: 100vh;
}

/* Sidebar */
.sidebar {
    width: 240px;
    background: #fff;
    border-right: 1px solid rgba(0,0,0,0.08);
    padding: 16px 0;
    position: fixed;
    height: 100vh;
    overflow-y: auto;
}

.logo-section {
    padding: 0 16px 16px;
    border-bottom: 1px solid rgba(0,0,0,0.08);
}

.logo-title {
    font-size: 20px;
    font-weight: 700;
}

.nav-section {
    padding: 16px;
}

.nav-label {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: rgba(0,0,0,0.45);
    margin-bottom: 8px;
}

.nav-item {
    display: flex;
    align-items: center;
    padding: 8px 10px;
    border-radius: 6px;
    cursor: pointer;
    margin-bottom: 2px;
    color: rgba(0,0,0,0.65);
    text-decoration: none;
    font-size: 12px;
}

.nav-item:hover {
    background: rgba(0,0,0,0.04);
}

.nav-item.active {
    background: rgba(0,0,0,0.08);
    color: rgba(0,0,0,0.88);
    font-weight: 500;
}

/* Main Content */
.main-content {
    flex: 1;
    margin-left: 240px;
    padding: 20px;
}

.page-header {
    margin-bottom: 20px;
}

.page-title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 4px;
}

.page-subtitle {
    font-size: 12px;
    color: rgba(0,0,0,0.45);
}

/* Stats Grid */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
    margin-bottom: 20px;
}

.stat-card {
    background: #fff;
    border-radius: 10px;
    padding: 16px;
    border: 1px solid rgba(0,0,0,0.08);
}

.stat-label {
    font-size: 11px;
    color: rgba(0,0,0,0.45);
    margin-bottom: 6px;
}

.stat-value {
    font-size: 22px;
    font-weight: 600;
}

/* Chart Grid */
.chart-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 20px;
}

.chart-card {
    background: #fff;
    border-radius: 10px;
    border: 1px solid rgba(0,0,0,0.08);
}

.chart-card.full-width {
    grid-column: span 2;
}

.chart-card.third-width {
    grid-column: span 1;
}

.chart-header {
    padding: 12px 16px;
    border-bottom: 1px solid rgba(0,0,0,0.06);
}

.chart-title {
    font-size: 13px;
    font-weight: 600;
}

.chart-subtitle {
    font-size: 11px;
    color: rgba(0,0,0,0.45);
}

.chart-body {
    padding: 12px;
}

.chart-container {
    width: 100%;
    height: 350px;
}

.chart-container.large {
    height: 450px;
}

.chart-container.small {
    height: 280px;
}

/* Section Headers */
.section-header {
    margin: 24px 0 12px;
    padding-bottom: 6px;
    border-bottom: 2px solid rgba(0,0,0,0.08);
}

.section-title {
    font-size: 14px;
    font-weight: 600;
}

/* Data Tables */
.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
}

.data-table th {
    text-align: left;
    padding: 10px 12px;
    background: #f8f8f8;
    font-weight: 600;
    border-bottom: 2px solid rgba(0,0,0,0.1);
}

.data-table td {
    padding: 8px 12px;
    border-bottom: 1px solid rgba(0,0,0,0.06);
}

.data-table tr:hover {
    background: rgba(0,0,0,0.02);
}

.data-table .number {
    text-align: right;
    font-variant-numeric: tabular-nums;
}

/* Badges */
.domain-badge {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 500;
}

/* Tabs */
.tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
}

.tab {
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 11px;
    background: rgba(0,0,0,0.04);
    border: none;
}

.tab.active {
    background: rgba(0,0,0,0.88);
    color: #fff;
}

/* Responsive */
@media (max-width: 1200px) {
    .chart-grid {
        grid-template-columns: 1fr;
    }

    .chart-card.full-width {
        grid-column: span 1;
    }

    .stats-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 768px) {
    .sidebar {
        display: none;
    }

    .main-content {
        margin-left: 0;
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

---

## Usage Tips

1. **Consistent Spacing**: Use multiples of 4px (4, 8, 12, 16, 20, 24)
2. **Border Radius**: Standard is 10px for cards, 6px for buttons/tabs, 4px for badges
3. **Shadows**: Minimal use - rely on borders instead
4. **Color Opacity**: Use rgba() for consistent transparency
5. **Typography Scale**: Maintain the established hierarchy
6. **Grid Gaps**: Standard 12px gap between grid items
7. **Padding**: Cards use 16px, chart headers use 12px 16px

---

## Dependencies

**Font:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Charts (if needed):**
```html
<script src="https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js"></script>
```

---

## License
This design system is part of the Bento Markets Analytics project.

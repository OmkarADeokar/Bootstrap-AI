# Resource Allocation Dashboard

A modern React dashboard for tracking and managing engineering resource allocation across different work categories.

## Features

- **Real-time Resource Tracking**: Monitor Full-Time Equivalent (FTE) engineers across projects
- **Work Category Management**: Track allocation across Roadmap, Technical Debt, Bug Fixes, Security, and Infrastructure
- **Threshold Alerts**: Real-time alerts for allocation thresholds
- **Visual Analytics**: Donut charts, stacked bar charts, and allocation tables
- **Team Insights**: Key insights and actionable recommendations
- **Multi-project Support**: Track resources across multiple projects
- **Filterable Views**: Filter by project, team, role, and location

## Tech Stack

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Scripts** - Build and dev server

## Installation

1. Clone or navigate to this directory
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser

## Build

To create a production build:
```bash
npm run build
```

## Project Structure

```
resource-allocation-dashboard/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── App.jsx             # Main dashboard component
│   ├── index.js            # React entry point
│   └── index.css           # Global styles with Tailwind
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Dependencies
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs tests (if configured)

## Dashboard Sections

1. **Sidebar Navigation** - Main navigation with executive views and delivery metrics
2. **Metrics Cards** - Summary cards showing key metrics (Engineers, Hours, Categories, Roadmap Focus)
3. **Threshold Alerts** - Real-time status of allocation thresholds
4. **Allocation Distribution** - Donut chart visualization
5. **Work Allocation Table** - Detailed FTE breakdown by category
6. **Allocation Trends** - Historical stacked bar chart
7. **Key Insights** - AI-generated insights and patterns
8. **Recommendations** - Actionable recommendations based on data

## Customization

- Edit the data in `src/App.jsx` to update metrics, allocations, and insights
- Modify Tailwind classes to change styling
- Update the sidebar navigation by editing the `NavItem` components
- Customize charts by editing the chart component functions

## License

Created by DevAlign (Deloitte AI)

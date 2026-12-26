import type { DashboardSpec, WidgetSpec } from '../../../shared/src/index.js';

function graphicForDomain(spec: DashboardSpec): { widget: WidgetSpec; w: number; h: number } | null {
  const key = `${spec.title} ${spec.brief.context}`.toLowerCase();

  if (/clinic|hospital|patient|triage|st\. jude/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_clinic_floor',
        type: 'floor_plan',
        title: 'Clinic Wing & ER Bay Spatial Map',
        subtitle: 'Live zone utilization — click or hover any bay',
        floorLabel: 'Level 1 · Outpatient & ER',
        zones: [
          { id: 'er', code: 'ER-1', label: 'ER Triage Bays', x: 5, y: 6, w: 30, h: 24, utilization: 89, metric: '16/18 beds', detail: '41m median wait · +2 float RNs recommended', status: 'watch' },
          { id: 'card', code: 'C-2', label: 'Cardiology Wing', x: 38, y: 6, w: 28, h: 24, utilization: 74, metric: '11/15 rooms', detail: 'Dr. Maya Patel · 94.2 HCAHPS', status: 'optimal' },
          { id: 'peds', code: 'P-3', label: 'Pediatrics', x: 69, y: 6, w: 26, h: 24, utilization: 68, metric: '9/13 rooms', detail: 'Dr. Priya Nair · On-time starts 91%', status: 'healthy' },
          { id: 'ortho', code: 'O-4', label: 'Orthopedics & Imaging', x: 5, y: 34, w: 43, h: 22, utilization: 71, metric: 'MRI #2 Open', detail: 'Referral completion up +9 pts', status: 'optimal' },
          { id: 'lab', code: 'L-5', label: 'Fast-Track Lab & Pharmacy', x: 52, y: 34, w: 43, h: 22, utilization: 82, metric: '14m TAT', detail: 'Avg blood-panel turnaround 14 min', status: 'healthy' },
        ],
      },
    };
  }

  if (/bistro|restaurant|dining|menu margin/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_dining_floor',
        type: 'floor_plan',
        title: 'Dining Room Seat Occupancy Blueprint',
        subtitle: 'Peak Friday 19:30 seating snapshot',
        floorLabel: 'Main Floor & Patio',
        zones: [
          { id: 'main', code: 'Z-A', label: 'Main Dining Room', x: 5, y: 6, w: 42, h: 28, utilization: 96, metric: '46/48 seats', detail: 'Avg turn 64m · 6 guests waiting', status: 'critical' },
          { id: 'bar', code: 'BAR', label: 'Raw Bar & Cocktails', x: 50, y: 6, w: 24, h: 28, utilization: 88, metric: '14/16 stools', detail: 'Espresso Tonic top margin driver', status: 'watch' },
          { id: 'patio', code: 'OUT', label: 'Heated Courtyard', x: 77, y: 6, w: 18, h: 50, utilization: 75, metric: '18/24 seats', detail: '2 tables opening in 15 min', status: 'optimal' },
          { id: 'pdr', code: 'PDR', label: 'Private Tasting Room', x: 5, y: 38, w: 34, h: 18, utilization: 100, metric: 'Party of 12', detail: 'Prix-fixe wine pairing ($1,440)', status: 'optimal' },
          { id: 'pass', code: 'B-OH', label: 'Kitchen Pass & Prep', x: 42, y: 38, w: 32, h: 18, utilization: 84, metric: '11m ticket', detail: 'Miso Salmon Bowl peak firing', status: 'healthy' },
        ],
      },
    };
  }

  if (/retail flagship|soho|store operations/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_store_floor',
        type: 'floor_plan',
        title: 'SoHo Flagship Store Zone Heatmap',
        subtitle: 'Foot traffic dwell & sales density by department',
        floorLabel: 'Ground Floor · 6,400 sq ft',
        zones: [
          { id: 'entry', code: 'A1', label: 'Window & Hero Display', x: 5, y: 6, w: 28, h: 24, utilization: 92, metric: '$1,540/sf', detail: 'Outerwear seasonal feature wall', status: 'optimal' },
          { id: 'denim', code: 'B2', label: 'Denim & Fit Studio', x: 36, y: 6, w: 30, h: 24, utilization: 79, metric: '$1,120/sf', detail: 'Stylist-assisted CVR 31%', status: 'healthy' },
          { id: 'bopis', code: 'PU', label: 'BOPIS Pickup Counter', x: 69, y: 6, w: 26, h: 24, utilization: 86, metric: '18m ready', detail: '28% of total store revenue', status: 'watch' },
          { id: 'knit', code: 'C1', label: 'Knitwear & Core Tees', x: 5, y: 34, w: 46, h: 22, utilization: 71, metric: '$880/sf', detail: 'Strong repeat basket attach', status: 'healthy' },
          { id: 'acc', code: 'D2', label: 'Checkout & Accessories', x: 54, y: 34, w: 41, h: 22, utilization: 89, metric: '3.4m queue', detail: 'RF tags reduced shrink 45 bps', status: 'optimal' },
        ],
      },
    };
  }

  if (/fitness|foundry wellness|pilates/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_studio_floor',
        type: 'floor_plan',
        title: 'Studio Floor & Recovery Zone Map',
        subtitle: '18:30 peak class capacity',
        floorLabel: 'Flagship Studio',
        zones: [
          { id: 'pil', code: 'R-1', label: 'Reformer Pilates', x: 5, y: 6, w: 32, h: 26, utilization: 98, metric: '16/16 mats', detail: 'Waitlist: 8 · Coach Maya Lin', status: 'critical' },
          { id: 'hiit', code: 'H-2', label: 'HIIT Foundry Turf', x: 40, y: 6, w: 32, h: 26, utilization: 86, metric: '24/28 spots', detail: 'Coach Derek Brooks', status: 'watch' },
          { id: 'spin', code: 'S-3', label: 'Spin Loft', x: 75, y: 6, w: 20, h: 26, utilization: 78, metric: '22/28 bikes', detail: 'Open spots on Row 3', status: 'healthy' },
          { id: 'plunge', code: 'REC', label: 'Cold Plunge & Sauna', x: 5, y: 36, w: 90, h: 20, utilization: 69, metric: '24% attach', detail: '4 plunges + cedar sauna open', status: 'optimal' },
        ],
      },
    };
  }

  if (/skylink|airline|flight ops/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_flight_routes',
        type: 'route_map',
        title: 'Live Hub-and-Spoke Flight Corridor Network',
        subtitle: 'Hover or click any corridor for D0 reliability & turnaround status',
        hubs: [
          { id: 'sfo', code: 'SFO', label: 'San Francisco', x: 14, y: 42, volume: 90, status: 'optimal' },
          { id: 'den', code: 'DEN', label: 'Denver', x: 38, y: 48, volume: 78, status: 'watch' },
          { id: 'ord', code: 'ORD', label: 'Chicago', x: 60, y: 36, volume: 85, status: 'watch' },
          { id: 'jfk', code: 'JFK', label: 'New York', x: 81, y: 32, volume: 82, status: 'optimal' },
          { id: 'mia', code: 'MIA', label: 'Miami', x: 76, y: 80, volume: 58, status: 'healthy' },
          { id: 'lhr', code: 'LHR', label: 'London', x: 93, y: 18, volume: 65, status: 'optimal' },
        ],
        routes: [
          { from: 'sfo', to: 'jfk', label: 'SFO → JFK (Transcon)', metric: '91.2% D0 · 41m turn', status: 'optimal' },
          { from: 'den', to: 'ord', label: 'DEN → ORD (Evening Bank)', metric: '76.4% D0 · 54m turn', status: 'watch' },
          { from: 'sfo', to: 'den', label: 'SFO → DEN', metric: '89.1% D0 · 38m turn', status: 'healthy' },
          { from: 'ord', to: 'jfk', label: 'ORD → JFK', metric: '80.2% D0 · 48m turn', status: 'watch' },
          { from: 'jfk', to: 'lhr', label: 'JFK → LHR (Intl)', metric: '93.8% D0 · 92% load', status: 'optimal' },
          { from: 'jfk', to: 'mia', label: 'JFK → MIA', metric: '85.0% D0 · 44m turn', status: 'healthy' },
        ],
      },
    };
  }

  if (/freight|port logistics|supply chain/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_freight_routes',
        type: 'route_map',
        title: 'Global Ocean & Air Freight Corridor Map',
        subtitle: 'Active container strings with dwell & OTIF alerts',
        hubs: [
          { id: 'lax', code: 'LAX', label: 'Los Angeles', x: 16, y: 45, volume: 90, status: 'healthy' },
          { id: 'sav', code: 'SAV', label: 'Savannah', x: 34, y: 54, volume: 68, status: 'optimal' },
          { id: 'rtm', code: 'RTM', label: 'Rotterdam', x: 54, y: 30, volume: 78, status: 'watch' },
          { id: 'ham', code: 'HAM', label: 'Hamburg', x: 60, y: 20, volume: 54, status: 'healthy' },
          { id: 'sin', code: 'SIN', label: 'Singapore', x: 76, y: 74, volume: 82, status: 'optimal' },
          { id: 'sha', code: 'SHA', label: 'Shanghai', x: 88, y: 42, volume: 95, status: 'healthy' },
        ],
        routes: [
          { from: 'sha', to: 'lax', label: 'SHA → LAX (Maersk String)', metric: '93.4% OTIF · 4.2d dwell', status: 'healthy' },
          { from: 'sin', to: 'sav', label: 'SIN → SAV (East Coast)', metric: '94.6% OTIF · 4.6d dwell', status: 'optimal' },
          { from: 'sha', to: 'rtm', label: 'SHA → RTM (Congested)', metric: '84.1% OTIF · 6.4d dwell', status: 'watch' },
          { from: 'rtm', to: 'ham', label: 'RTM → HAM (Feeder)', metric: '88.5% OTIF · 5.2d dwell', status: 'healthy' },
          { from: 'sha', to: 'rtm', label: 'Air Bridge Expedite (DHL)', metric: '98.2% OTIF · 1.4d', status: 'optimal' },
        ],
      },
    };
  }

  if (/metrolink|transit|ev charging/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_ev_matrix',
        type: 'status_matrix',
        title: 'Midtown EV Fast-Charging Hub — Live Stall Board',
        subtitle: '350kW DC stall telemetry & dispatch status',
        groupLabel: 'Bay A · Midtown Hub',
        columns: 4,
        units: [
          { id: 'c1', label: 'EV-01', subLabel: '350kW DC', metric: '184 kW · 62%', status: 'busy' },
          { id: 'c2', label: 'EV-02', subLabel: '350kW DC', metric: 'Available', status: 'online' },
          { id: 'c3', label: 'EV-03', subLabel: '350kW DC', metric: '212 kW · 41%', status: 'busy' },
          { id: 'c4', label: 'EV-04', subLabel: '150kW DC', metric: 'Available', status: 'online' },
          { id: 'c5', label: 'EV-05', subLabel: '350kW DC', metric: '98 kW · 89%', status: 'busy' },
          { id: 'c6', label: 'EV-06', subLabel: '150kW DC', metric: 'Available', status: 'online' },
          { id: 'c7', label: 'EV-07', subLabel: '350kW DC', metric: 'Fault · Cable', status: 'offline' },
          { id: 'c8', label: 'EV-08', subLabel: '350kW DC', metric: 'Derated 40%', status: 'degraded' },
        ],
      },
    };
  }

  if (/platform sre|error budget|telemetry/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_sre_flow',
        type: 'pipeline_flow',
        title: 'Production Request Architecture & Latency Path',
        subtitle: 'End-to-end critical path across us-east-1',
        stages: [
          { id: 'edge', code: 'CDN', label: 'edge-gateway', metric: '19 ms', subMetric: '3,120 req/s', dropOff: '99.99%', status: 'optimal', owner: 'Edge Team' },
          { id: 'auth', code: 'IAM', label: 'auth-token-svc', metric: '36 ms', subMetric: 'JWT verify', dropOff: '99.98%', status: 'optimal', owner: 'Identity' },
          { id: 'api', code: 'API', label: 'billing-ledger-api', metric: '88 ms', subMetric: 'REST + gRPC', dropOff: '99.95%', status: 'healthy', owner: 'Core Platform' },
          { id: 'wrk', code: 'Q', label: 'stripe-webhook-worker', metric: '194 ms', subMetric: 'Lag 3x spike', dropOff: '99.84%', status: 'watch', owner: 'Billing' },
          { id: 'db', code: 'DB', label: 'pg-primary-us-east', metric: '52 ms', subMetric: 'CPU 78%', status: 'healthy', owner: 'Data Infra' },
        ],
      },
    };
  }

  if (/payments risk|card fraud/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_fraud_flow',
        type: 'pipeline_flow',
        title: 'Real-Time Payment Risk Decision Pipeline',
        subtitle: 'Live card authorization screening & friction rates',
        stages: [
          { id: 'chk', code: 'IN', label: 'Checkout Auth', metric: '$2.21M', subMetric: '100% traffic', dropOff: '−1.2%', status: 'healthy', owner: 'Checkout' },
          { id: 'rad', code: 'ML', label: 'Stripe Radar ML', metric: '98.8%', subMetric: '142 rules hit', dropOff: '−0.9%', status: 'optimal', owner: 'Risk ML' },
          { id: 'tds', code: '3DS', label: 'Adaptive 3DS2', metric: '4.1%', subMetric: 'Challenged', dropOff: '−0.3%', status: 'watch', owner: 'Fraud Ops' },
          { id: 'iss', code: 'BNK', label: 'Issuer Auth', metric: '96.4%', subMetric: 'Approved', status: 'optimal', owner: 'Networks' },
        ],
      },
    };
  }

  if (/secops|threat defense|crowdstrike/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_soc_flow',
        type: 'pipeline_flow',
        title: 'SOAR Automated Threat Containment Pipeline',
        subtitle: 'Signal ingestion to resolved incident (18 min MTTC)',
        stages: [
          { id: 'waf', code: 'WAF', label: 'Cloudflare WAF', metric: '14.2K', subMetric: 'Probes blocked', dropOff: '97%', status: 'optimal', owner: 'NetSec' },
          { id: 'edr', code: 'EDR', label: 'CrowdStrike + Okta', metric: '426', subMetric: 'Detections', dropOff: '82%', status: 'healthy', owner: 'SOC L1' },
          { id: 'tri', code: 'TRI', label: 'SOAR Auto-Triage', metric: '74', subMetric: 'Case queue', dropOff: '96%', status: 'watch', owner: 'SOC L2' },
          { id: 'res', code: 'OK', label: 'Contained & Patched', metric: '18 min', subMetric: 'Median MTTC', status: 'optimal', owner: 'SecEng' },
        ],
      },
    };
  }

  if (/plant 4|oee & production/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_mfg_flow',
        type: 'pipeline_flow',
        title: 'Shop Floor Production Line Flow',
        subtitle: 'Throughput & bottleneck status across Line A → Packaging',
        stages: [
          { id: 'cnc', code: 'CNC', label: 'Line A CNC Milling', metric: '84.6%', subMetric: 'OEE · 28m down', dropOff: '98.6%', status: 'healthy', owner: 'Shift A' },
          { id: 'asm', code: 'ASM', label: 'Line B Assembly', metric: '80.1%', subMetric: 'OEE · 41m down', dropOff: '98.1%', status: 'healthy', owner: 'Shift B' },
          { id: 'pnt', code: 'PNT', label: 'Paint Bay 2', metric: '71.8%', subMetric: '3.6% scrap alert', dropOff: '96.4%', status: 'watch', owner: 'Shift C' },
          { id: 'pak', code: 'PAK', label: 'Packaging Cell 4', metric: '89.2%', subMetric: '4,380 units/day', status: 'optimal', owner: 'Shift A' },
        ],
      },
    };
  }

  if (/people ops|talent funnel/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_hr_flow',
        type: 'pipeline_flow',
        title: 'Recruiting Loop Architecture & Pass-Through',
        subtitle: 'SLA health from inbound sourcing to signed offer',
        stages: [
          { id: 'src', code: '01', label: 'Sourced / Referral', metric: '2,480', subMetric: 'Ref: 88% accept', dropOff: '24.8%', status: 'optimal', owner: 'Sourcers' },
          { id: 'scr', code: '02', label: 'Recruiter Screen', metric: '615', subMetric: '2.1d SLA', dropOff: '33.2%', status: 'healthy', owner: 'Recruiting' },
          { id: 'tec', code: '03', label: 'Technical / Loop', metric: '204', subMetric: 'Bottleneck stage', dropOff: '33.3%', status: 'watch', owner: 'Hiring Mgrs' },
          { id: 'fin', code: '04', label: 'Executive Final', metric: '68', subMetric: '4.2d SLA', dropOff: '50.0%', status: 'healthy', owner: 'Exec Team' },
          { id: 'off', code: '05', label: 'Offer Accepted', metric: '34', subMetric: '79.4% close rate', status: 'optimal', owner: 'People Ops' },
        ],
      },
    };
  }

  if (/legal ops|contracts & spend/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_legal_flow',
        type: 'pipeline_flow',
        title: 'Enterprise Contract Lifecycle & Turnaround',
        subtitle: 'Median 7.4 business days end-to-end (goal ≤ 6d)',
        stages: [
          { id: 'req', code: 'IN', label: 'Sales Intake', metric: '0.4 d', subMetric: 'Ironclad form', dropOff: '100%', status: 'optimal', owner: 'Deal Desk' },
          { id: 'drf', code: 'D1', label: 'MSA / DPA Draft', metric: '1.1 d', subMetric: 'Self-serve DPA', dropOff: '94%', status: 'optimal', owner: 'Legal Ops' },
          { id: 'red', code: 'RL', label: 'Redline Negotiation', metric: '4.2 d', subMetric: 'Liability cap top', dropOff: '81%', status: 'watch', owner: 'Commercial' },
          { id: 'gc', code: 'GC', label: 'GC Sign-Off & eSign', metric: '1.7 d', subMetric: 'DocuSign complete', status: 'healthy', owner: 'General Counsel' },
        ],
      },
    };
  }

  if (/meridian build|construction|capex/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_const_gantt',
        type: 'timeline_roadmap',
        title: 'Commercial Build Schedule & Critical Path Milestones',
        subtitle: 'FY26–27 active jobsites vs baseline',
        rangeLabel: 'Q1 2026 — Q4 2027',
        todayPct: 54,
        phases: [
          { id: 'p1', label: 'Oakridge School — Structural', owner: 'Site Team D', startPct: 4, endPct: 46, progress: 100, milestone: 'Done · +9d early', status: 'complete' },
          { id: 'p2', label: 'Riverfront Lofts — Envelope', owner: 'Apex Glazing', startPct: 18, endPct: 68, progress: 74, milestone: '74% · CPI 1.01', status: 'on_track' },
          { id: 'p3', label: 'Harborview Wing — MEP Steel', owner: 'MechPro', startPct: 28, endPct: 82, progress: 52, milestone: 'At Risk · 5 RFIs', status: 'at_risk' },
          { id: 'p4', label: 'Downtown Transit — Crane Phase', owner: 'Civic Crew', startPct: 36, endPct: 92, progress: 44, milestone: '6 critical RFIs', status: 'at_risk' },
          { id: 'p5', label: 'Portfolio Commissioning', owner: 'QA / Handover', startPct: 76, endPct: 98, progress: 0, milestone: 'Q4 2027', status: 'upcoming' },
        ],
      },
    };
  }

  if (/helixbio|clinical trial/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_trial_gantt',
        type: 'timeline_roadmap',
        title: 'FDA Study Phase & Database Lock Roadmap',
        subtitle: 'Protocol milestone pacing across active studies',
        rangeLabel: '2025 — 2028',
        todayPct: 58,
        phases: [
          { id: 't1', label: 'NEUR-118 Phase I Dose Escalation', owner: 'Tokyo Univ.', startPct: 8, endPct: 52, progress: 92, milestone: '92% · 0 SAEs', status: 'complete' },
          { id: 't2', label: 'ONC-204 Phase II Enrollment', owner: 'Mayo Clinic', startPct: 22, endPct: 70, progress: 94, milestone: '94% Enrolled', status: 'on_track' },
          { id: 't3', label: 'CARD-309 Phase III EU Sites', owner: 'Charité Berlin', startPct: 32, endPct: 86, progress: 48, milestone: 'At Risk · Ethics', status: 'at_risk' },
          { id: 't4', label: 'FDA Database Lock & NDA Prep', owner: 'Reg Affairs', startPct: 72, endPct: 96, progress: 12, milestone: 'Target Q2 2027', status: 'upcoming' },
        ],
      },
    };
  }

  if (/northstar b2b|board brief|saas/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_saas_roadmap',
        type: 'timeline_roadmap',
        title: 'Strategic Board Initiatives & Revenue Milestones',
        subtitle: 'Key execution tracks behind $5.0M FY ARR plan',
        rangeLabel: 'Q1 — Q4 2026',
        todayPct: 78,
        phases: [
          { id: 's1', label: 'AI Copilot Add-On GA', owner: 'Product', startPct: 6, endPct: 48, progress: 100, milestone: '$640K ARR', status: 'complete' },
          { id: 's2', label: 'EMEA Enterprise Pod (2 AEs)', owner: 'Sales', startPct: 30, endPct: 82, progress: 84, milestone: 'Germany +25%', status: 'on_track' },
          { id: 's3', label: 'Fjord Analytics QBR Rescue', owner: 'CS Exec', startPct: 62, endPct: 94, progress: 35, milestone: 'Health 61 → 80', status: 'at_risk' },
        ],
      },
    };
  }

  if (/cohort academy|edtech/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_edu_roadmap',
        type: 'timeline_roadmap',
        title: 'Spring Cohort Curriculum & Capstone Timeline',
        subtitle: 'Module completion checkpoints across 10 weeks',
        rangeLabel: 'Week 1 — Week 10',
        todayPct: 64,
        phases: [
          { id: 'e1', label: 'Module 1–2: Foundations', owner: 'Dr. Nina Gupta', startPct: 0, endPct: 34, progress: 100, milestone: '96% Done', status: 'complete' },
          { id: 'e2', label: 'Module 3: Async Lab Sprint', owner: 'Kenji Sato', startPct: 32, endPct: 58, progress: 62, milestone: 'Drop-off focus', status: 'at_risk' },
          { id: 'e3', label: 'Live Office Hours & Pods', owner: 'Marcus Cole', startPct: 54, endPct: 84, progress: 78, milestone: '+11% mastery', status: 'on_track' },
          { id: 'e4', label: 'Capstone Demo Day', owner: 'All Cohorts', startPct: 82, endPct: 100, progress: 0, milestone: 'Week 10', status: 'upcoming' },
        ],
      },
    };
  }

  if (/ironfall|liveops|gaming/.test(key)) {
    return {
      w: 12,
      h: 4,
      widget: {
        id: 'gfx_game_roadmap',
        type: 'timeline_roadmap',
        title: 'Season 4 LiveOps Event Calendar',
        subtitle: 'Major content beats & monetization drops',
        rangeLabel: 'Week 1 — Week 12',
        todayPct: 52,
        phases: [
          { id: 'g1', label: 'Season 4 Launch + Battle Pass', owner: 'LiveOps', startPct: 0, endPct: 26, progress: 100, milestone: '+18.6% DAU', status: 'complete' },
          { id: 'g2', label: 'Guild Wars Arena Tournament', owner: 'Gameplay', startPct: 24, endPct: 62, progress: 78, milestone: 'D7 +3.1 pts', status: 'on_track' },
          { id: 'g3', label: 'Tier 12 XP Rebalance Hotfix', owner: 'Economy', startPct: 48, endPct: 66, progress: 40, milestone: 'Thursday Patch', status: 'at_risk' },
          { id: 'g4', label: 'Double-XP Mobile Weekend', owner: 'Events', startPct: 72, endPct: 92, progress: 0, milestone: 'Upcoming', status: 'upcoming' },
        ],
      },
    };
  }

  if (/household wealth|personal finance|vanguard/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_wealth_waffle',
        type: 'allocation_grid',
        title: 'Portfolio Asset Allocation — 100-Cell Pictogram',
        subtitle: 'Each square = 1% of $486.2K total net worth',
        headline: 'Target: 75% Equities / 15% Fixed / 10% Cash — currently slightly heavy on cash.',
        format: 'currency',
        segments: [
          { label: 'Vanguard VTI (US Eq)', value: 268000, percent: 55 },
          { label: 'Fidelity 401(k) Index', value: 144000, percent: 30 },
          { label: 'Treasury Bill Ladder', value: 44200, percent: 9 },
          { label: 'High-Yield Cash', value: 30000, percent: 6 },
        ],
      },
    };
  }

  if (/civic impact|nonprofit|donor/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_np_waffle',
        type: 'allocation_grid',
        title: 'Where Every Donated Dollar Goes',
        subtitle: '100-cell impact efficiency breakdown (audited FY26)',
        headline: '84¢ of every $1 funds direct community aid — well above the 75¢ charity benchmark.',
        segments: [
          { label: 'Direct Program Aid', value: 84, percent: 84 },
          { label: 'Core Operations', value: 10, percent: 10 },
          { label: 'Fundraising & Match', value: 6, percent: 6 },
        ],
      },
    };
  }

  if (/clean energy|solar|grid dispatch/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_energy_waffle',
        type: 'allocation_grid',
        title: 'Zero-Carbon Generation Mix (100-Cell Share)',
        subtitle: 'Past 30 days net metered across 4 utility assets',
        headline: 'Solar + Battery dispatch supply 67% of peak afternoon demand.',
        format: 'compact',
        unit: 'MWh',
        segments: [
          { label: 'Mojave Solar West', value: 48200, percent: 32 },
          { label: 'Texas Battery Reserve', value: 39400, percent: 27 },
          { label: 'Columbia Hydro', value: 32100, percent: 22 },
          { label: 'Gorge Wind + Sonora', value: 28900, percent: 19 },
        ],
      },
    };
  }

  if (/harborshield|insurance|underwriting/.test(key)) {
    return {
      w: 12,
      h: 5,
      widget: {
        id: 'gfx_ins_waffle',
        type: 'allocation_grid',
        title: 'Combined Ratio — Every $100 of Written Premium',
        subtitle: 'Actuarial breakdown (under $100 = underwriting profit)',
        headline: '$94.80 incurred claims & expenses per $100 premium leaves $5.20 net profit.',
        format: 'currency',
        segments: [
          { label: 'Incurred Claims (Loss)', value: 61.2, percent: 61 },
          { label: 'Acquisition & Brokerage', value: 22.1, percent: 22 },
          { label: 'Operations & Claims Exp', value: 11.5, percent: 12 },
          { label: 'Underwriting Profit', value: 5.2, percent: 5 },
        ],
      },
    };
  }

  return {
    w: 12,
    h: 4,
    widget: {
      id: 'gfx_default_matrix',
      type: 'status_matrix',
      title: 'Operational Unit Status Board',
      subtitle: 'Live health indicators across core active units',
      groupLabel: 'Primary Operations',
      columns: 4,
      units: [
        { id: 'u1', label: 'Core Channel', subLabel: 'Primary driver', metric: 'Optimal', status: 'online' },
        { id: 'u2', label: 'Growth Loop', subLabel: 'Active funnel', metric: '+14% MoM', status: 'busy' },
        { id: 'u3', label: 'Key Partner', subLabel: 'Check pacing', metric: 'Watch', status: 'degraded' },
        { id: 'u4', label: 'Target SLA', subLabel: 'Rolling 30d', metric: '96.4%', status: 'online' },
      ],
    },
  };
}

export function attachIndustryGraphic(spec: DashboardSpec): DashboardSpec {
  const firstTab = spec.tabs[0];
  if (!firstTab) return spec;
  const graphic = graphicForDomain(spec);
  if (!graphic) return spec;

  if (firstTab.widgets.some((w) => w.id === graphic.widget.id)) return spec;
  const maxY = firstTab.layout.reduce((acc, item) => Math.max(acc, item.y + item.h), 0);

  return {
    ...spec,
    tabs: [
      {
        ...firstTab,
        widgets: [...firstTab.widgets, graphic.widget],
        layout: [
          ...firstTab.layout,
          { i: graphic.widget.id, x: 0, y: maxY, w: graphic.w, h: graphic.h },
        ],
      },
      ...spec.tabs.slice(1),
    ],
  };
}

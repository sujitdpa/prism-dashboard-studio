// Auto-generated from official MIT-licensed tremorlabs/tremor-blocks repository
// Copyright (c) 2025 Tremor Labs, Inc. (MIT License — see /tremor-blocks/LICENSE.md)
import type { TremorCatalogCategory, TremorUnitSpec } from './tremorCatalog.js';

export interface OfficialTremorCategoryMeta {
  id: string;
  name: string;
  count: number;
  hasCharts: boolean;
  prismCategory: TremorCatalogCategory;
  previewBlockId: string;
  defaultW: number;
  defaultH: number;
}

export interface OfficialTremorVariantItem {
  label: string;
  value?: string;
  delta?: string;
  positive?: boolean;
}

export interface OfficialTremorVariant {
  heading?: string;
  subtext?: string;
  traits: string[];
  items?: OfficialTremorVariantItem[];
  tabs?: string[];
  series?: string[];
  columns?: string[];
}

export interface OfficialTremorBlockMeta {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  prismCategory: TremorCatalogCategory;
  previewBlockId: string;
  description: string;
  defaultW: number;
  defaultH: number;
  hasCharts: boolean;
  unitSpec: TremorUnitSpec;
  variant?: OfficialTremorVariant;
}

export const OFFICIAL_TREMOR_CATEGORIES: OfficialTremorCategoryMeta[] = [
  {
    "id": "account-and-user-management",
    "name": "Account and User Management",
    "count": 15,
    "hasCharts": false,
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "defaultW": 6,
    "defaultH": 4
  },
  {
    "id": "area-charts",
    "name": "Area Charts",
    "count": 16,
    "hasCharts": true,
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "defaultW": 8,
    "defaultH": 5
  },
  {
    "id": "badges",
    "name": "Badges",
    "count": 13,
    "hasCharts": false,
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "defaultW": 4,
    "defaultH": 3
  },
  {
    "id": "banners",
    "name": "Banners",
    "count": 5,
    "hasCharts": false,
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "defaultW": 12,
    "defaultH": 3
  },
  {
    "id": "bar-charts",
    "name": "Bar Charts",
    "count": 12,
    "hasCharts": true,
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "defaultW": 6,
    "defaultH": 5
  },
  {
    "id": "bar-lists",
    "name": "Bar Lists",
    "count": 7,
    "hasCharts": false,
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "defaultW": 5,
    "defaultH": 5
  },
  {
    "id": "billing-usage",
    "name": "Billing & Usage",
    "count": 10,
    "hasCharts": false,
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "defaultW": 6,
    "defaultH": 4
  },
  {
    "id": "chart-compositions",
    "name": "Chart Compositions",
    "count": 15,
    "hasCharts": true,
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "defaultW": 8,
    "defaultH": 5
  },
  {
    "id": "chart-tooltips",
    "name": "Chart Tooltips",
    "count": 21,
    "hasCharts": true,
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "defaultW": 4,
    "defaultH": 4
  },
  {
    "id": "donut-charts",
    "name": "Donut Charts",
    "count": 7,
    "hasCharts": true,
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "defaultW": 5,
    "defaultH": 5
  },
  {
    "id": "dialogs",
    "name": "Dialogs",
    "count": 9,
    "hasCharts": false,
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "defaultW": 5,
    "defaultH": 4
  },
  {
    "id": "empty-states",
    "name": "Empty States",
    "count": 10,
    "hasCharts": false,
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "defaultW": 6,
    "defaultH": 4
  },
  {
    "id": "feature-sections",
    "name": "Feature Sections",
    "count": 12,
    "hasCharts": false,
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "defaultW": 8,
    "defaultH": 5
  },
  {
    "id": "file-upload",
    "name": "File Upload",
    "count": 7,
    "hasCharts": false,
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "defaultW": 6,
    "defaultH": 4
  },
  {
    "id": "form-layouts",
    "name": "Form Layouts",
    "count": 6,
    "hasCharts": false,
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "defaultW": 6,
    "defaultH": 5
  },
  {
    "id": "filterbar",
    "name": "Filterbar",
    "count": 16,
    "hasCharts": false,
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "defaultW": 12,
    "defaultH": 3
  },
  {
    "id": "grid-lists",
    "name": "Grid Lists",
    "count": 15,
    "hasCharts": false,
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "defaultW": 8,
    "defaultH": 4
  },
  {
    "id": "kpi-cards",
    "name": "KPI Cards",
    "count": 29,
    "hasCharts": true,
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "defaultW": 4,
    "defaultH": 3
  },
  {
    "id": "line-charts",
    "name": "Line Charts",
    "count": 12,
    "hasCharts": true,
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "defaultW": 6,
    "defaultH": 5
  },
  {
    "id": "logins",
    "name": "Logins",
    "count": 10,
    "hasCharts": false,
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "defaultW": 5,
    "defaultH": 5
  },
  {
    "id": "onboarding-feed",
    "name": "Onboarding & Feed",
    "count": 16,
    "hasCharts": false,
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "defaultW": 6,
    "defaultH": 5
  },
  {
    "id": "page-shells",
    "name": "Page Shells",
    "count": 6,
    "hasCharts": false,
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "defaultW": 12,
    "defaultH": 3
  },
  {
    "id": "pricing-sections",
    "name": "Pricing Sections",
    "count": 8,
    "hasCharts": false,
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "defaultW": 8,
    "defaultH": 4
  },
  {
    "id": "spark-charts",
    "name": "Spark Charts",
    "count": 6,
    "hasCharts": true,
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "defaultW": 6,
    "defaultH": 3
  },
  {
    "id": "status-monitoring",
    "name": "Status Monitoring",
    "count": 10,
    "hasCharts": false,
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "defaultW": 8,
    "defaultH": 4
  },
  {
    "id": "tables",
    "name": "Tables",
    "count": 11,
    "hasCharts": false,
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "defaultW": 12,
    "defaultH": 5
  },
  {
    "id": "table-pagination",
    "name": "Table Pagination",
    "count": 8,
    "hasCharts": false,
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "defaultW": 12,
    "defaultH": 3
  },
  {
    "id": "table-actions",
    "name": "Table Actions",
    "count": 11,
    "hasCharts": false,
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "defaultW": 12,
    "defaultH": 3
  }
];

export const OFFICIAL_TREMOR_BLOCKS: OfficialTremorBlockMeta[] = [
  {
    "id": "filterbar-01",
    "name": "Filterbar 1",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 1 — Free workspace (223), Pro workspace (350) · Unit: Count (#) · select, dark accent",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Free workspace",
          "value": "223",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Pro workspace",
          "value": "350",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Enterprise workspace",
          "value": "477",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "filterbar-02",
    "name": "Filterbar 2",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 2 — Emma Callister ($76K), John Mayer ($105.0K) · Unit: USD ($) · switch, select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "switch",
        "select",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Emma Callister",
          "value": "$76K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "John Mayer",
          "value": "$105.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Lena Stone",
          "value": "$134K",
          "delta": "+12.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "filterbar-03",
    "name": "Filterbar 3",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 3 — Line chart (71.3%), Bar chart (90.3%) · Unit: Percent (%) · select, donut",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "donut"
      ],
      "items": [
        {
          "label": "Line chart",
          "value": "71.3%",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Bar chart",
          "value": "90.3%",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Donut chart",
          "value": "45.3%",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Scatter chart",
          "value": "64.3%",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "filterbar-04",
    "name": "Filterbar 4",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 4 — Today (94.0K) · Unit: Volume (K/M) · dark accent, muted card",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "dark_accent",
        "muted_card",
        "input"
      ],
      "items": [
        {
          "label": "Today",
          "value": "94.0K",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "filterbar-05",
    "name": "Filterbar 5",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 5 — Week to Date (163 ms), Month to Date (194 ms) · Unit: Latency (ms) · select, dark accent",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "dark_accent",
        "muted_card",
        "input"
      ],
      "items": [
        {
          "label": "Week to Date",
          "value": "163 ms",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Month to Date",
          "value": "194 ms",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Year to Date",
          "value": "225 ms",
          "delta": "+6.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "filterbar-06",
    "name": "Filterbar 6",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 6 — test_workspace_us_west_01 (€90.0K), live_workspace_frankfurt_02 (€113.0K) · Unit: EUR (€) · sort chevrons, action menu",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "sort_chevrons",
        "action_menu",
        "dark_accent"
      ],
      "items": [
        {
          "label": "test_workspace_us_west_01",
          "value": "€90.0K",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "live_workspace_frankfurt_02",
          "value": "€113.0K",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "live_workspace_zurich_01",
          "value": "€136.0K",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "ecommerce_analytics_api",
          "value": "€159.0K",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "filterbar-07",
    "name": "Filterbar 7",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 7 — Vector Index (365 GB), Object Bucket (436 GB) · Unit: Storage (GB) · bulk checkbox, action menu",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "bulk_checkbox",
        "action_menu",
        "dark_accent",
        "muted_card",
        "input"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "365 GB",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "436 GB",
          "delta": "-5.4%",
          "positive": false
        },
        {
          "label": "Audit Logs",
          "value": "507 GB",
          "delta": "+7.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "filterbar-08",
    "name": "Filterbar 8",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 8 — alphabetical (2,308 req/s), Reverse alphabetical (2,727 req/s) · Unit: Rate (req/s) · action menu, dark accent",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "action_menu",
        "dark_accent",
        "muted_card",
        "input"
      ],
      "items": [
        {
          "label": "alphabetical",
          "value": "2,308 req/s",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Reverse alphabetical",
          "value": "2,727 req/s",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Created at",
          "value": "3,146 req/s",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Last day",
          "value": "3,565 req/s",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "filterbar-09",
    "name": "Filterbar 9",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 9 — API Gateway SLA (99.73%), Auth Cluster (99.86%) · Unit: Uptime SLA (%) · bulk checkbox, action menu",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "bulk_checkbox",
        "action_menu",
        "dark_accent",
        "muted_card",
        "input"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.73%",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.86%",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.10%",
          "delta": "+3.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "filterbar-10",
    "name": "Filterbar 10",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 10 — Last day (64 pts), Last 15 days (73 pts) · Unit: Score (/100) · date picker, sort chevrons",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "date_picker",
        "sort_chevrons",
        "action_menu",
        "dark_accent",
        "muted_card",
        "input"
      ],
      "items": [
        {
          "label": "Last day",
          "value": "64 pts",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Last 15 days",
          "value": "73 pts",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Last 30 days",
          "value": "82 pts",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "Last 60 days",
          "value": "91 pts",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "filterbar-11",
    "name": "Filterbar 11",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 11 — Switzerland (2.7x), Germany (3.4x) · Unit: Multiplier (x) · select, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "multi_col",
        "date_picker",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Switzerland",
          "value": "2.7x",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Germany",
          "value": "3.4x",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Austria",
          "value": "4.1x",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Italy",
          "value": "4.8x",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "filterbar-12",
    "name": "Filterbar 12",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 12 — Address (£175.0K), Product_id (£204.0K) · Unit: GBP (£) · select, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "input",
        "multi_col",
        "date_picker",
        "dark_accent",
        "muted_card",
        "action_button",
        "icon_outlined"
      ],
      "items": [
        {
          "label": "Address",
          "value": "£175.0K",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Product_id",
          "value": "£204.0K",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Amount",
          "value": "£233.0K",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "Status",
          "value": "£22.0K",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "filterbar-13",
    "name": "Filterbar 13",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 13 — Booking amount (2.1m), Transaction ID (3.2m) · Unit: Duration (m/h) · select, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "input",
        "multi_col",
        "date_picker",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Booking amount",
          "value": "2.1m",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Transaction ID",
          "value": "3.2m",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Acquisition costs",
          "value": "4.3m",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Number of guests",
          "value": "5.4m",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "filterbar-14",
    "name": "Filterbar 14",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 14 — Developer (10 seats), Designer (21 seats) · Unit: Seats (#) · select, sort chevrons",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "sort_chevrons",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Developer",
          "value": "10 seats",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Designer",
          "value": "21 seats",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Manager",
          "value": "32 seats",
          "delta": "+12.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "filterbar-15",
    "name": "Filterbar 15",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 15 — Greater than ($297K), Less than ($326.0K) · Unit: USD ($) · select, sort chevrons",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "input",
        "sort_chevrons",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Greater than",
          "value": "$297K",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Less than",
          "value": "$326.0K",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Equal to",
          "value": "$355K",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Between",
          "value": "$384.0K",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "filterbar-16",
    "name": "Filterbar 16",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 16 — Engineering (48.7%), Marketing (67.7%) · Unit: Percent (%) · checkbox, sort chevrons",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "checkbox",
        "sort_chevrons",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Engineering",
          "value": "48.7%",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Marketing",
          "value": "67.7%",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Sales",
          "value": "86.7%",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "Human Resources",
          "value": "41.7%",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "file-upload-01",
    "name": "File Upload 1",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "Set up your first workspace — Workspace name (2.2m) · Unit: Duration (m/h)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Set up your first workspace",
      "subtext": "You are only allowed to upload CSV, XLSX or XLS files.",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Workspace name",
          "value": "2.2m",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "file-upload-02",
    "name": "File Upload 2",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "Set up your first cloud storage — Bucket name (306), Visibility (433) · Unit: Count (#) · select, summary list",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Set up your first cloud storage",
      "traits": [
        "select",
        "input",
        "summary_list",
        "row_actions",
        "select_native",
        "dark_accent",
        "action_button"
      ],
      "items": [
        {
          "label": "Bucket name",
          "value": "306",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Visibility",
          "value": "433",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "File(s) upload",
          "value": "560",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Upload",
          "value": "687",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "file-upload-03",
    "name": "File Upload 3",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload — Upload (29 seats) · Unit: Seats (#) · progress bar, badge",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "progress_bar",
        "badge",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Upload",
          "value": "29 seats",
          "delta": "-7.5%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "file-upload-04",
    "name": "File Upload 4",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload — Upload ($110K) · Unit: USD ($) · badge, dark accent",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "badge",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Upload",
          "value": "$110K",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "file-upload-05",
    "name": "File Upload 5",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload — Conversion Rate (33.5%), Net Retention (52.5%) · Unit: Percent (%) · progress bar, summary list",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "progress_bar",
        "summary_list",
        "row_actions"
      ],
      "items": [
        {
          "label": "Conversion Rate",
          "value": "33.5%",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Net Retention",
          "value": "52.5%",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "Gross Margin",
          "value": "71.5%",
          "delta": "+10.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "file-upload-06",
    "name": "File Upload 6",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload — Upload (186 ms) · Unit: Latency (ms) · badge, muted card",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "badge",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Upload",
          "value": "186 ms",
          "delta": "-1.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "file-upload-07",
    "name": "File Upload 7",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload — Upload (151.0K) · Unit: Volume (K/M) · progress bar, badge",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "progress_bar",
        "badge",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Upload",
          "value": "151.0K",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "table-action-01",
    "name": "Table Action 1",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 1 — sales_by_day_api ($59K), marketing_campaign ($88.0K) · Unit: USD ($) · table, sort chevrons",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "table",
        "sort_chevrons",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "$59K",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "$88.0K",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "$117K",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "$146.0K",
          "delta": "live"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "table-action-02",
    "name": "Table Action 2",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 2 — sales_by_day_api ($76K), marketing_campaign ($105.0K) · Unit: USD ($) · table, sort arrows",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "table",
        "sort_arrows",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "$76K",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "$105.0K",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "$134K",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "$163.0K",
          "delta": "live"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "table-action-03",
    "name": "Table Action 3",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 3 — sales_by_day_api (99%), marketing_campaign (80%) · Unit: Percent (%) · table, sort triangles",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "table",
        "sort_triangles",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "99%",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "80%",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "80%",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "60%",
          "delta": "live"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "table-action-04",
    "name": "Table Action 4",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 4 — sales_by_day_api (140 ms), marketing_campaign (171 ms) · Unit: Latency (ms) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "bulk_checkbox",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "140 ms",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "171 ms",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "202 ms",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "233 ms",
          "delta": "live"
        }
      ],
      "columns": [
        "Name"
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "table-action-05",
    "name": "Table Action 5",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 5 — sales_by_day_api (113.0K), marketing_campaign (150.0K) · Unit: Volume (K/M) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "bulk_checkbox",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "113.0K",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "150.0K",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "187.0K",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "224.0K",
          "delta": "live"
        }
      ],
      "columns": [
        "Name",
        "Col 2",
        "Col 3"
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "table-action-06",
    "name": "Table Action 6",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 6 — sales_by_day_api (€90.0K), marketing_campaign (€113.0K) · Unit: EUR (€) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "€90.0K",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "€113.0K",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "€136.0K",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "€159.0K",
          "delta": "live"
        }
      ],
      "columns": [
        "Name",
        "Col 2",
        "Col 3"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "table-action-07",
    "name": "Table Action 7",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 7 — sales_by_day_api (2,097 req/s), marketing_campaign (2,516 req/s) · Unit: Rate (req/s) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "2,097 req/s",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "2,516 req/s",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "2,935 req/s",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "3,354 req/s",
          "delta": "live"
        }
      ],
      "columns": [
        "Name",
        "Col 2",
        "Col 3"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "table-action-08",
    "name": "Table Action 8",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 8 — sales_by_day_api (408 GB), marketing_campaign (479 GB) · Unit: Storage (GB) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "408 GB",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "479 GB",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "550 GB",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "621 GB",
          "delta": "live"
        }
      ],
      "columns": [
        "Name",
        "Col 2",
        "Col 3"
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "table-action-09",
    "name": "Table Action 9",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 9 — sales_by_day_api (99.73%), marketing_campaign (99.86%) · Unit: Uptime SLA (%) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "badge",
        "bulk_checkbox",
        "row_actions",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "99.73%",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "99.86%",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "99.10%",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "99.23%",
          "delta": "live"
        }
      ],
      "columns": [
        "Name",
        "Col 2",
        "Col 3"
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "table-action-10",
    "name": "Table Action 10",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 10 — sales_by_day_api (64 pts), marketing_campaign (73 pts) · Unit: Score (/100) · select, checkbox",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "selected",
      "traits": [
        "select",
        "checkbox",
        "table",
        "badge",
        "bulk_checkbox",
        "muted_card"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "64 pts",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "73 pts",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "82 pts",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "91 pts",
          "delta": "live"
        }
      ],
      "columns": [
        "Name",
        "Col 2",
        "Col 3"
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "table-action-11",
    "name": "Table Action 11",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 11 — All (2.7x) · Unit: Multiplier (x) · radio, table",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "radio",
        "table",
        "multi_col"
      ],
      "items": [
        {
          "label": "All",
          "value": "2.7x",
          "delta": "+11.7%",
          "positive": true
        }
      ],
      "columns": [
        "Name"
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "pagination-01",
    "name": "Pagination 1",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "ARR Run Rate Ledger — ARR Run Rate ($59K), Net Revenue ($88.0K) · Unit: USD ($) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page 1 of 12 · Pill controls",
      "traits": [
        "table",
        "badge",
        "action_button"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$59K",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Net Revenue",
          "value": "$88.0K",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "Gross Profit",
          "value": "$117K",
          "delta": "+8.4%",
          "positive": true
        }
      ],
      "columns": [
        "Entity",
        "USD",
        "Delta",
        "Status"
      ],
      "heading": "ARR Run Rate Ledger"
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "pagination-02",
    "name": "Pagination 2",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Daily Active Users Ledger — Daily Active Users (56.0K), Events Ingested (93.0K) · Unit: Volume (K/M) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page 2 / 12 · Squared controls",
      "traits": [
        "table",
        "badge",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "56.0K",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Events Ingested",
          "value": "93.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Indexed Docs",
          "value": "130.0K",
          "delta": "-1.8%",
          "positive": false
        }
      ],
      "columns": [
        "Entity",
        "Volume",
        "Delta",
        "Status"
      ],
      "heading": "Daily Active Users Ledger"
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "pagination-03",
    "name": "Pagination 3",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "EMEA Billings Ledger — EMEA Billings (€57.0K), DACH Subscriptions (€80.0K) · Unit: EUR (€) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Showing 1–8 of 88 · Pill pager",
      "traits": [
        "table",
        "badge",
        "row_count_pager",
        "action_button"
      ],
      "items": [
        {
          "label": "EMEA Billings",
          "value": "€57.0K",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "DACH Subscriptions",
          "value": "€80.0K",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "EU Expansion",
          "value": "€103.0K",
          "delta": "+4.8%",
          "positive": true
        }
      ],
      "columns": [
        "Entity",
        "EUR",
        "Delta",
        "Status"
      ],
      "heading": "EMEA Billings Ledger"
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "pagination-04",
    "name": "Pagination 4",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Ingest Rate Ledger — Ingest Rate (1,464 req/s), GraphQL Queries (1,883 req/s) · Unit: Rate (req/s) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "First / Prev / Next / Last · Double arrows",
      "traits": [
        "table",
        "badge",
        "double_arrows",
        "numbered_pages",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Ingest Rate",
          "value": "1,464 req/s",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "GraphQL Queries",
          "value": "1,883 req/s",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Edge Cache Hits",
          "value": "2,302 req/s",
          "delta": "+7.8%",
          "positive": true
        }
      ],
      "columns": [
        "Entity",
        "Rate",
        "Delta",
        "Status"
      ],
      "heading": "Ingest Rate Ledger"
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "pagination-05",
    "name": "Pagination 5",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Vector Index Ledger — Vector Index (279 GB), Object Bucket (350 GB) · Unit: Storage (GB) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Pages 1 · 2 · 3 … 12 · Pill buttons",
      "traits": [
        "table",
        "badge",
        "numbered_pages",
        "action_button"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "279 GB",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "350 GB",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "421 GB",
          "delta": "+10.8%",
          "positive": true
        }
      ],
      "columns": [
        "Entity",
        "Storage",
        "Delta",
        "Status"
      ],
      "heading": "Vector Index Ledger"
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "pagination-06",
    "name": "Pagination 6",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "API Gateway SLA Ledger — API Gateway SLA (99.52%), Auth Cluster (99.65%) · Unit: Uptime SLA (%) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Pages 1 · 2 · 3 … 12 · Bordered bar",
      "traits": [
        "table",
        "badge",
        "numbered_pages",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.52%",
          "delta": "+10.2%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.65%",
          "delta": "+2.4%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.78%",
          "delta": "-4.2%",
          "positive": false
        }
      ],
      "columns": [
        "Entity",
        "Uptime",
        "Delta",
        "Status"
      ],
      "heading": "API Gateway SLA Ledger"
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "pagination-07",
    "name": "Pagination 7",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Lighthouse Perf Ledger — Lighthouse Perf (67 pts), NPS Benchmark (76 pts) · Unit: Score (/100) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Compact stepper · 22 rows/page",
      "traits": [
        "table",
        "badge",
        "numbered_pages",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Lighthouse Perf",
          "value": "67 pts",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "NPS Benchmark",
          "value": "76 pts",
          "delta": "-5.4%",
          "positive": false
        },
        {
          "label": "Security Posture",
          "value": "85 pts",
          "delta": "+7.2%",
          "positive": true
        }
      ],
      "columns": [
        "Entity",
        "Score",
        "Delta",
        "Status"
      ],
      "heading": "Lighthouse Perf Ledger"
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "pagination-08",
    "name": "Pagination 8",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "LTV / CAC Ratio Ledger — LTV / CAC Ratio (5.4x), Cache Speedup (1.9x) · Unit: Multiplier (x) · table, badge",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Full ledger footer · 240 total records",
      "traits": [
        "table",
        "badge",
        "numbered_pages",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "LTV / CAC Ratio",
          "value": "5.4x",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "Cache Speedup",
          "value": "1.9x",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "ROAS Efficiency",
          "value": "2.6x",
          "delta": "+10.2%",
          "positive": true
        }
      ],
      "columns": [
        "Entity",
        "Multiplier",
        "Delta",
        "Status"
      ],
      "heading": "LTV / CAC Ratio Ledger"
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "login-01",
    "name": "Login 1",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Log in or create account — Email (Step 1), Sign in (Step 2) · Unit: Workflow / UI",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Log in or create account",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Sign in",
          "value": "Step 2",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "john@company.com",
          "value": "Step 3",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-02",
    "name": "Login 2",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Log in or create account — Email (Step 1), Password (Step 2) · Unit: Workflow / UI",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Log in or create account",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Sign in",
          "value": "Step 3",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "john@company.com",
          "value": "Step 4",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-03",
    "name": "Login 3",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Welcome Back — Email (Step 1), Password (Step 2) · Unit: Workflow / UI",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome Back",
      "subtext": "Enter your credentials to access your account.",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Sign in",
          "value": "Step 3",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "john@company.com",
          "value": "Step 4",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-04",
    "name": "Login 4",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to your account — Email (Step 1), Password (Step 2) · Unit: Workflow / UI · donut",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to your account",
      "subtext": "Company",
      "traits": [
        "input",
        "donut",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Sign in",
          "value": "Step 3",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "john@company.com",
          "value": "Step 4",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-05",
    "name": "Login 5",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Create new account for workspace — Name (Step 1), Email (Step 2) · Unit: Workflow / UI · checkbox, bulk checkbox",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Create new account for workspace",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "input",
        "checkbox",
        "bulk_checkbox",
        "donut",
        "action_button"
      ],
      "items": [
        {
          "label": "Name",
          "value": "Step 1",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Email",
          "value": "Step 2",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Password",
          "value": "Step 3",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Confirm password",
          "value": "Step 4",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-06",
    "name": "Login 6",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to your account — Email (Step 1), Password (Step 2) · Unit: Workflow / UI · footer link, donut",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to your account",
      "subtext": "Company",
      "traits": [
        "input",
        "footer_link",
        "donut",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Sign in",
          "value": "Step 3",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "john@company.com",
          "value": "Step 4",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-07",
    "name": "Login 7",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to Platform — Continue with Email (Step 1) · Unit: Workflow / UI · badge, dark accent",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to Platform",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "badge",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Continue with Email",
          "value": "Step 1",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-08",
    "name": "Login 8",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to Platform — Email (Step 1), Password (Step 2) · Unit: Workflow / UI",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to Platform",
      "subtext": "Do not have an account?",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Continue",
          "value": "Step 3",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Sign in with SSO",
          "value": "Step 4",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-09",
    "name": "Login 9",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Get started now — Email (Step 1), Password (Step 2) · Unit: Workflow / UI",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Get started now",
      "subtext": "Enter your credentials to access your account",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Continue",
          "value": "Step 3",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "john@company.com",
          "value": "Step 4",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "login-10",
    "name": "Login 10",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Get started now — Email (Step 1), Password (Step 2) · Unit: Workflow / UI · multi col",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Get started now",
      "subtext": "Enter your credentials to access your account",
      "traits": [
        "input",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Password",
          "value": "Step 2",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Continue",
          "value": "Step 3",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "john@company.com",
          "value": "Step 4",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "spark-chart-01",
    "name": "Spark Chart 1",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 1 — Active Workspaces (223), Open Tickets (350) · Unit: Count (#) · spark",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "spark"
      ],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "223",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "350",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "Merged PRs",
          "value": "477",
          "delta": "+8.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "spark-chart-02",
    "name": "Spark Chart 2",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 2 — Admin Seats (22 seats), Creator Licenses (33 seats) · Unit: Seats (#) · spark, summary list",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "subtext": "Watchlist",
      "traits": [
        "spark",
        "summary_list"
      ],
      "items": [
        {
          "label": "Admin Seats",
          "value": "22 seats",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Creator Licenses",
          "value": "33 seats",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Viewer Seats",
          "value": "44 seats",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "spark-chart-03",
    "name": "Spark Chart 3",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 3 — ARR Run Rate ($93K), Net Revenue ($122.0K) · Unit: USD ($) · tabs, spark",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "subtext": "Watchlist",
      "traits": [
        "tabs",
        "spark",
        "summary_list",
        "multi_col"
      ],
      "tabs": [
        "Trending",
        "Watchlist"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$93K",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Net Revenue",
          "value": "$122.0K",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Gross Profit",
          "value": "$151K",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "spark-chart-04",
    "name": "Spark Chart 4",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 4 — Monthly active users (84.4%), Monthly sessions (39.4%) · Unit: Percent (%) · spark, multi col",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "spark",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly active users",
          "value": "84.4%",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Monthly sessions",
          "value": "39.4%",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Monthly user growth",
          "value": "4.9%",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "spark-chart-05",
    "name": "Spark Chart 5",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 5 — Doorbell, Inc. (163 ms), Solid Bit Holding (194 ms) · Unit: Latency (ms) · spark, multi col",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "spark",
        "multi_col"
      ],
      "items": [
        {
          "label": "Doorbell, Inc.",
          "delta": "+2.3%",
          "positive": true,
          "value": "163 ms"
        },
        {
          "label": "Solid Bit Holding",
          "delta": "-0.9%",
          "positive": false,
          "value": "194 ms"
        },
        {
          "label": "Off Running AG",
          "delta": "+4.1%",
          "positive": true,
          "value": "225 ms"
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "spark-chart-06",
    "name": "Spark Chart 6",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 6 — Dow Jones (132.0K), SMI (169.0K) · Unit: Volume (K/M) · spark, multi col",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "spark",
        "multi_col"
      ],
      "items": [
        {
          "label": "Dow Jones",
          "delta": "-3.2%",
          "positive": false,
          "value": "132.0K"
        },
        {
          "label": "SMI",
          "delta": "+4.1%",
          "positive": true,
          "value": "169.0K"
        },
        {
          "label": "S&P 500",
          "delta": "-6.9%",
          "positive": false,
          "value": "206.0K"
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "bar-list-01",
    "name": "Bar List 1",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Bar List 1 — /home (1.9x), /blocks (2.6x) · Unit: Multiplier (x) · bar list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "subtext": "Top pages",
      "traits": [
        "bar_list",
        "action_button"
      ],
      "items": [
        {
          "label": "/home",
          "value": "1.9x",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "/blocks",
          "value": "2.6x",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "/components",
          "value": "3.3x",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "4.0x",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "bar-list-02",
    "name": "Bar List 2",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Pages — /home (£45.0K), /blocks (£74.0K) · Unit: GBP (£) · bar list, status pill",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Pages",
      "subtext": "Top pages",
      "traits": [
        "input",
        "bar_list",
        "status_pill",
        "dialog_trigger",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "/home",
          "value": "£45.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "/blocks",
          "value": "£74.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "/components",
          "value": "£103.0K",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "£132.0K",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "bar-list-03",
    "name": "Bar List 3",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "category_bar",
    "description": "Top 5 pages — /home (3.6m), /blocks (4.7m) · Unit: Duration (m/h) · bar list, status pill",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Top 5 pages",
      "subtext": "Website visitors",
      "traits": [
        "input",
        "bar_list",
        "status_pill",
        "dialog_trigger",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "/home",
          "value": "3.6m",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "/blocks",
          "value": "4.7m",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "/components",
          "value": "5.8m",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "6.9m",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "bar-list-04",
    "name": "Bar List 4",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Order overview — ID-2340 (472), ID-2344 (599) · Unit: Count (#) · progress bar, summary list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Order overview",
      "subtext": "*]:bg-gray-200 [&>*]:dark:bg-gray-700\"",
      "traits": [
        "input",
        "progress_bar",
        "summary_list",
        "dialog_trigger",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "ID-2340",
          "value": "472",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "ID-2344",
          "value": "599",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "ID-1385",
          "value": "726",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "ID-1393",
          "value": "853",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "bar-list-05",
    "name": "Bar List 5",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Order overview — ID-2340 (43 seats), ID-2344 (54 seats) · Unit: Seats (#) · progress bar, summary list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Order overview",
      "subtext": "*]:bg-gray-200 [&>*]:dark:bg-gray-800\"",
      "traits": [
        "input",
        "progress_bar",
        "summary_list",
        "dialog_trigger",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "ID-2340",
          "value": "43 seats",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "ID-2344",
          "value": "54 seats",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "ID-1385",
          "value": "17 seats",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "ID-1393",
          "value": "28 seats",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "bar-list-06",
    "name": "Bar List 6",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "category_bar",
    "description": "Bar List 6 — United States of America ($144K), India ($173.0K) · Unit: USD ($) · tabs, bar list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "subtext": "Locations",
      "traits": [
        "tabs",
        "bar_list"
      ],
      "items": [
        {
          "label": "United States of America",
          "value": "$144K",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "India",
          "value": "$173.0K",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Germany",
          "value": "$202K",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "Brazil",
          "value": "$231.0K",
          "delta": "-11.7%",
          "positive": false
        }
      ],
      "tabs": [
        "Country",
        "City"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "bar-list-07",
    "name": "Bar List 7",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Visitors — United States of America (59.7%), India (78.7%) · Unit: Percent (%) · bar list, badge",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Visitors",
      "traits": [
        "bar_list",
        "badge",
        "muted_card"
      ],
      "items": [
        {
          "label": "United States of America",
          "value": "59.7%",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "India",
          "value": "78.7%",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Germany",
          "value": "33.7%",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Brazil",
          "value": "52.7%",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "tracker-01",
    "name": "Tracker 1",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Lena's Website — Daily Active Users (37.0K), Events Ingested (74.0K) · Unit: Volume (K/M) · tracker, badge",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "tracker",
        "badge",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "37.0K",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Events Ingested",
          "value": "74.0K",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "Indexed Docs",
          "value": "111.0K",
          "delta": "+8.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "tracker-02",
    "name": "Tracker 2",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "Lena's Website — EMEA Billings (€46.0K), DACH Subscriptions (€69.0K) · Unit: EUR (€) · tracker, badge",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "tracker",
        "badge",
        "sort_chevrons",
        "pill_pager",
        "bulk_checkbox",
        "muted_card"
      ],
      "items": [
        {
          "label": "EMEA Billings",
          "value": "€46.0K",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "DACH Subscriptions",
          "value": "€69.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "EU Expansion",
          "value": "€92.0K",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "tracker-03",
    "name": "Tracker 3",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Scanned databases — Ingest Rate (1,253 req/s), GraphQL Queries (1,672 req/s) · Unit: Rate (req/s) · tracker, badge",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Scanned databases",
      "traits": [
        "tracker",
        "badge",
        "footer_link",
        "pill_pager"
      ],
      "items": [
        {
          "label": "Ingest Rate",
          "value": "1,253 req/s",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "GraphQL Queries",
          "value": "1,672 req/s",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Edge Cache Hits",
          "value": "2,091 req/s",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "tracker-04",
    "name": "Tracker 4",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "Lena's Website — Vector Index (236 GB), Object Bucket (307 GB) · Unit: Storage (GB) · tracker, badge",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "tracker",
        "badge",
        "summary_list",
        "bulk_checkbox",
        "muted_card"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "236 GB",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "Object Bucket",
          "value": "307 GB",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "378 GB",
          "delta": "+7.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "tracker-05",
    "name": "Tracker 5",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Lena's Website — API Gateway SLA (99.45%), Auth Cluster (99.58%) · Unit: Uptime SLA (%) · accordion, tracker",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "accordion",
        "tracker",
        "badge",
        "bulk_checkbox",
        "muted_card"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.45%",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.58%",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.71%",
          "delta": "+10.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "tracker-06",
    "name": "Tracker 6",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "Emma's Online-Shop — Lighthouse Perf (92 pts), NPS Benchmark (65 pts) · Unit: Score (/100) · tracker, accent bar",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Emma's Online-Shop",
      "traits": [
        "tracker",
        "accent_bar",
        "bulk_checkbox",
        "icon_filled"
      ],
      "items": [
        {
          "label": "Lighthouse Perf",
          "value": "92 pts",
          "delta": "+10.2%",
          "positive": true
        },
        {
          "label": "NPS Benchmark",
          "value": "65 pts",
          "delta": "+2.4%",
          "positive": true
        },
        {
          "label": "Security Posture",
          "value": "74 pts",
          "delta": "-4.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "tracker-07",
    "name": "Tracker 7",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Platform status — LTV / CAC Ratio (4.9x), Cache Speedup (1.4x) · Unit: Multiplier (x) · accordion, tracker",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Platform status",
      "subtext": "Last updated on Dec 27 at 03:12am PST",
      "traits": [
        "accordion",
        "tracker",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "LTV / CAC Ratio",
          "value": "4.9x",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "Cache Speedup",
          "value": "1.4x",
          "delta": "-5.4%",
          "positive": false
        },
        {
          "label": "ROAS Efficiency",
          "value": "2.1x",
          "delta": "+7.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "tracker-08",
    "name": "Tracker 8",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "All services are online — UK Enterprise (£123.0K), London Pipeline (£152.0K) · Unit: GBP (£) · tracker, bulk checkbox",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "All services are online",
      "subtext": "{tooltip === 'Operational' ? (",
      "traits": [
        "tracker",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "UK Enterprise",
          "value": "£123.0K",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "London Pipeline",
          "value": "£152.0K",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "Fintech GMV",
          "value": "£181.0K",
          "delta": "+10.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "tracker-09",
    "name": "Tracker 9",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "All services are online — Median MTTR (7.8m), Onboarding Time (8.9m) · Unit: Duration (m/h) · tracker, accent bar",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "All services are online",
      "traits": [
        "tracker",
        "accent_bar",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "Median MTTR",
          "value": "7.8m",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Onboarding Time",
          "value": "8.9m",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Avg Session",
          "value": "1.5m",
          "delta": "+3.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "tracker-10",
    "name": "Tracker 10",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "All services are online — Active Workspaces (970), Open Tickets (1,097) · Unit: Count (#) · tracker, accent bar",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "All services are online",
      "traits": [
        "tracker",
        "accent_bar",
        "footer_link",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "970",
          "delta": "+3.0%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "1,097",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Merged PRs",
          "value": "1,224",
          "delta": "-6.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "badge-01",
    "name": "Badge 1",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 1 — 9.3%, 1.9% · Unit: Percent (%) · badge, trend arrow",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "outline",
        "sort_triangles"
      ],
      "items": [
        {
          "label": "9.3%",
          "positive": true
        },
        {
          "label": "1.9%",
          "positive": false
        },
        {
          "label": "0.6%"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "badge-02",
    "name": "Badge 2",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 2 — 9.3%, 1.9% · Unit: Percent (%) · badge, trend arrow",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "soft_fill",
        "sort_arrows",
        "muted_card"
      ],
      "items": [
        {
          "label": "9.3%",
          "positive": true
        },
        {
          "label": "1.9%",
          "positive": false
        },
        {
          "label": "0.6%"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "badge-03",
    "name": "Badge 3",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 3 — 9.3%, 1.9% · Unit: Percent (%) · badge, trend arrow",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "ring_fill",
        "sort_arrows",
        "muted_card"
      ],
      "items": [
        {
          "label": "9.3%",
          "positive": true
        },
        {
          "label": "1.9%",
          "positive": false
        },
        {
          "label": "0.6%"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "badge-04",
    "name": "Badge 4",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 4 — 13.3%, 1.9% · Unit: Percent (%) · badge, trend arrow",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "split_icon",
        "sort_arrows",
        "dark_accent"
      ],
      "items": [
        {
          "label": "13.3%",
          "positive": true
        },
        {
          "label": "1.9%",
          "positive": false
        },
        {
          "label": "0.6%"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "badge-05",
    "name": "Badge 5",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 5 — In progress (+5.1%), Obsolete (-0.6%) · Unit: Percent (%) · badge, pill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "status_pair",
        "pill_pager",
        "dark_accent"
      ],
      "items": [
        {
          "label": "In progress",
          "value": "+5.1%",
          "positive": true
        },
        {
          "label": "Obsolete",
          "value": "-0.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "badge-06",
    "name": "Badge 6",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 6 — Department (Sales), Region (EU) · Unit: Filter Tag · badge, removable",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "removable",
        "split_key",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Department",
          "value": "Sales"
        },
        {
          "label": "Region",
          "value": "EU"
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Filter Tag",
      "valueFormat": "integer",
      "sampleDisplay": "Dept: Sales"
    }
  },
  {
    "id": "badge-07",
    "name": "Badge 7",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 7 — Department (Sales), Tier (Pro) · Unit: Filter Pill · badge, pill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "removable",
        "split_key",
        "pill_pager",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Department",
          "value": "Sales"
        },
        {
          "label": "Tier",
          "value": "Pro"
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Filter Pill",
      "valueFormat": "integer",
      "sampleDisplay": "Tier: Pro"
    }
  },
  {
    "id": "badge-08",
    "name": "Badge 8",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 8 — Protection (Active), 2FA (Enabled) · Unit: Uptime SLA (%) · badge, pill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "icon_split",
        "bulk_checkbox",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Protection",
          "value": "Active",
          "positive": true
        },
        {
          "label": "2FA",
          "value": "Enabled",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "badge-09",
    "name": "Badge 9",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 9 — John Doe, Elena Rostova · Unit: Member Chip · badge, pill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "avatar",
        "pill_pager"
      ],
      "items": [
        {
          "label": "John Doe"
        },
        {
          "label": "Elena Rostova"
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Member Chip",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "John Doe"
    }
  },
  {
    "id": "badge-10",
    "name": "Badge 10",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 10 — John Doe, Elena Rostova · Unit: Removable Chip · badge, pill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "avatar",
        "removable",
        "pill_pager"
      ],
      "items": [
        {
          "label": "John Doe"
        },
        {
          "label": "Elena Rostova"
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Removable Chip",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "Elena R. ×"
    }
  },
  {
    "id": "badge-11",
    "name": "Badge 11",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 11 — Major incident (Updates), Operational (Live) · Unit: Uptime SLA (%) · badge, solid split",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "solid_split"
      ],
      "items": [
        {
          "label": "Major incident",
          "value": "Updates",
          "positive": false
        },
        {
          "label": "Operational",
          "value": "Live",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "badge-12",
    "name": "Badge 12",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Badge 12 — Deploy, Preview · Unit: Multiplier (x) · badge, gradient glow",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "gradient_glow"
      ],
      "items": [
        {
          "label": "Deploy"
        },
        {
          "label": "Preview"
        },
        {
          "label": "Ship"
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "badge-13",
    "name": "Badge 13",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Create — Create, Share · Unit: Count (#) · badge, elevated chip",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Create",
      "traits": [
        "badge",
        "elevated_chip"
      ],
      "items": [
        {
          "label": "Create"
        },
        {
          "label": "Share"
        },
        {
          "label": "Stack"
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "empty-state-01",
    "name": "Empty state 1",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Total API requests — Active Workspaces (223), Open Tickets (350) · Unit: Count (#)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Total API requests",
      "subtext": "No data to show",
      "traits": [],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "223",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "350",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "Merged PRs",
          "value": "477",
          "delta": "+8.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "empty-state-02",
    "name": "Empty state 2",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Total API requests — p95 Read Latency (94 ms), Auth Token TTFT (125 ms) · Unit: Latency (ms) · muted card",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Total API requests",
      "subtext": "No data to show",
      "traits": [
        "muted_card"
      ],
      "items": [
        {
          "label": "p95 Read Latency",
          "value": "94 ms",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Auth Token TTFT",
          "value": "125 ms",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "DB Query p99",
          "value": "156 ms",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "empty-state-03",
    "name": "Empty state 3",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Total API requests — ARR Run Rate ($93K), Net Revenue ($122.0K) · Unit: USD ($)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Total API requests",
      "subtext": "No data available",
      "traits": [
        "action_button"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$93K",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Net Revenue",
          "value": "$122.0K",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Gross Profit",
          "value": "$151K",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "empty-state-04",
    "name": "Empty state 4",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_circle_goal",
    "description": "Capacity — Storage used (94.0K), Members (131.0K) · Unit: Volume (K/M) · progress circle, multi col",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Capacity",
      "subtext": "No activity measured yet.",
      "traits": [
        "progress_circle",
        "multi_col",
        "dark_accent",
        "muted_card"
      ],
      "items": [
        {
          "label": "Storage used",
          "value": "94.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Members",
          "value": "131.0K",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "API requests",
          "value": "168.0K",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "empty-state-05",
    "name": "Empty state 5",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_circle_goal",
    "description": "Overview — Storage (279 GB), API requests (350 GB) · Unit: Storage (GB) · progress circle, footer link",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Overview",
      "traits": [
        "progress_circle",
        "footer_link",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Storage",
          "value": "279 GB",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "API requests",
          "value": "350 GB",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Web analytics",
          "value": "421 GB",
          "delta": "+6.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "empty-state-06",
    "name": "Empty state 6",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Requests — Successful requests (46.6%), Errors (65.6%) · Unit: Percent (%) · tabs, footer link",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Requests",
      "traits": [
        "tabs",
        "footer_link",
        "muted_card"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "46.6%",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Errors",
          "value": "65.6%",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Online shop",
          "value": "84.6%",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "Blog",
          "value": "39.6%",
          "delta": "-11.7%",
          "positive": false
        }
      ],
      "tabs": [
        "Ratio",
        "Successful requests",
        "Errors"
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "empty-state-07",
    "name": "Empty state 7",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Sales and profit overview — Sales (99.59%), Profit (99.72%) · Unit: Uptime SLA (%) · muted card",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Sales and profit overview",
      "traits": [
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Sales",
          "value": "99.59%",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Profit",
          "value": "99.72%",
          "delta": "+6.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "empty-state-08",
    "name": "Empty state 8",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "stacked_area_card",
    "description": "Revenue and profit overview — Lighthouse Perf (78 pts), NPS Benchmark (87 pts) · Unit: Score (/100) · area, accent bar",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Revenue and profit overview",
      "traits": [
        "area",
        "accent_bar",
        "multi_col"
      ],
      "series": [
        "Profit",
        "Revenue"
      ],
      "items": [
        {
          "label": "Lighthouse Perf",
          "value": "78 pts",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "NPS Benchmark",
          "value": "87 pts",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "Security Posture",
          "value": "96 pts",
          "delta": "+10.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "empty-state-09",
    "name": "Empty state 9",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Dashboard — Enable Analytics (2,519 req/s) · Unit: Rate (req/s) · tabs, footer link",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Dashboard",
      "subtext": "View and analyze current stats about your business",
      "traits": [
        "tabs",
        "footer_link",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Enable Analytics",
          "value": "2,519 req/s",
          "delta": "-7.5%",
          "positive": false
        }
      ],
      "tabs": [
        "Overview",
        "Detail"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "empty-state-10",
    "name": "Empty state 10",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Dashboard — Admin Seats (30 seats), Creator Licenses (41 seats) · Unit: Seats (#) · tabs, summary list",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Dashboard",
      "subtext": "View and analyze current stats about your business",
      "traits": [
        "tabs",
        "summary_list",
        "multi_col",
        "action_button"
      ],
      "tabs": [
        "Overview",
        "Detail"
      ],
      "items": [
        {
          "label": "Admin Seats",
          "value": "30 seats",
          "delta": "+3.0%",
          "positive": true
        },
        {
          "label": "Creator Licenses",
          "value": "41 seats",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Viewer Seats",
          "value": "52 seats",
          "delta": "-6.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "banner-01",
    "name": "Banner 1",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace — Get started (99.17%) · Unit: Uptime SLA (%) · callout",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Start with our step-by-step guide to configure the workspace to your",
      "traits": [
        "callout",
        "action_button"
      ],
      "items": [
        {
          "label": "Get started",
          "value": "99.17%",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "banner-02",
    "name": "Banner 2",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace — Get started (94 ms) · Unit: Latency (ms) · callout, dark accent",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Start with our step-by-step guide to configure the workspace to",
      "traits": [
        "callout",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Get started",
          "value": "94 ms",
          "delta": "+5.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "banner-03",
    "name": "Banner 3",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace — How it works (193 GB), Get started (264 GB) · Unit: Storage (GB) · callout, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Follow the steps below or browse our developer documentation to start",
      "traits": [
        "callout",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "How it works",
          "value": "193 GB",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Get started",
          "value": "264 GB",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Examples gallery",
          "value": "335 GB",
          "delta": "+1.9%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "banner-04",
    "name": "Banner 4",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace — How it works (84.4%), Get started (39.4%) · Unit: Percent (%) · callout, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Follow the steps below or browse our developer documentation to start",
      "traits": [
        "callout",
        "multi_col",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "How it works",
          "value": "84.4%",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Get started",
          "value": "39.4%",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Examples gallery",
          "value": "58.4%",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "banner-05",
    "name": "Banner 5",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Create your first dashboard — Connect data (5.0m), Add metrics (6.1m) · Unit: Duration (m/h) · callout, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Create your first dashboard",
      "subtext": "Set up your first dashboard. Connect to a data source, create metrics",
      "traits": [
        "callout",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Connect data",
          "value": "5.0m",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Add metrics",
          "value": "6.1m",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Create report",
          "value": "7.2m",
          "delta": "+6.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "table-01",
    "name": "Table 1",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api ($59K), marketing_campaign ($88.0K) · Unit: USD ($) · table, status pill",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "$59K",
          "delta": "live"
        },
        {
          "label": "marketing_campaign",
          "value": "$88.0K",
          "delta": "live"
        },
        {
          "label": "sales_campaign",
          "value": "$117K",
          "delta": "live"
        },
        {
          "label": "development_env",
          "value": "$146.0K",
          "delta": "live"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "table-02",
    "name": "Table 2",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (99.24%), marketing_campaign (99.37%) · Unit: Uptime SLA (%) · table, status pill",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "99.24%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "99.37%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "99.50%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "99.63%",
          "delta": "Live"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "table-03",
    "name": "Table 3",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (95 pts), marketing_campaign (68 pts) · Unit: Score (/100) · table, status pill",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "95 pts",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "68 pts",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "77 pts",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "86 pts",
          "delta": "Live"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "table-04",
    "name": "Table 4",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (3.4x), marketing_campaign (4.1x) · Unit: Multiplier (x) · table, badge",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "badge",
        "status_pill",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "3.4x",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "4.1x",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "4.8x",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "5.5x",
          "delta": "Live"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "table-05",
    "name": "Table 5",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (£84.0K), marketing_campaign (£113.0K) · Unit: GBP (£) · progress circle, table",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "progress_circle",
        "table",
        "status_pill",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "£84.0K",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "£113.0K",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "£142.0K",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "£171.0K",
          "delta": "Live"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "table-06",
    "name": "Table 6",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (5.7m), marketing_campaign (6.8m) · Unit: Duration (m/h) · table, status pill",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "5.7m",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "6.8m",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "7.9m",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "9.0m",
          "delta": "Live"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "table-07",
    "name": "Table 7",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (721), marketing_campaign (848) · Unit: Count (#) · select, table",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "select",
        "table",
        "status_pill",
        "select_native",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "721",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "848",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "975",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "1,102",
          "delta": "Downtime"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "table-08",
    "name": "Table 8",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api (16 seats), marketing_campaign (27 seats) · Unit: Seats (#) · select, table",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "select",
        "table",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "16 seats",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "27 seats",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "38 seats",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "49 seats",
          "delta": "Downtime"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "table-09",
    "name": "Table 9",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — sales_by_day_api ($195K), marketing_campaign ($224.0K) · Unit: USD ($) · spark, table",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "spark",
        "table",
        "status_pill",
        "action_button"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "$195K",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "$224.0K",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "$253K",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "$282.0K",
          "delta": "Downtime"
        }
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "table-10",
    "name": "Table 10",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Table 10 — Conversion Rate (34.1%), Net Retention (53.1%) · Unit: Percent (%)",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [],
      "items": [
        {
          "label": "Conversion Rate",
          "value": "34.1%",
          "delta": "+3.0%",
          "positive": true
        },
        {
          "label": "Net Retention",
          "value": "53.1%",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Gross Margin",
          "value": "72.1%",
          "delta": "-6.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "table-11",
    "name": "Table 11",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Cohort Retention — p95 Read Latency (61 ms), Auth Token TTFT (92 ms) · Unit: Latency (ms) · table, muted card",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Cohort Retention",
      "subtext": "Track customer engagement patterns and analyze support trends across",
      "traits": [
        "table",
        "muted_card"
      ],
      "columns": [
        "Name",
        "Week"
      ],
      "items": [
        {
          "label": "p95 Read Latency",
          "value": "61 ms",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Auth Token TTFT",
          "value": "92 ms",
          "delta": "-7.8%",
          "positive": false
        },
        {
          "label": "DB Query p99",
          "value": "123 ms",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "kpi-card-01",
    "name": "Kpi Card 1",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "Kpi Card 1 — Unique visitors (1.9x), Bounce rate (2.6x) · Unit: USD ($) · multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Unique visitors",
          "value": "1.9x",
          "delta": "-12.5%",
          "positive": false
        },
        {
          "label": "Bounce rate",
          "value": "2.6x",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Visit duration",
          "value": "3.3x",
          "delta": "+19.7%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$4.86M"
    }
  },
  {
    "id": "kpi-card-02",
    "name": "KPI Card 2",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 2 — Daily active users (£45.0K), Weekly sessions (£74.0K) · Unit: GBP (£) · badge, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "badge",
        "multi_col"
      ],
      "items": [
        {
          "label": "Daily active users",
          "value": "£45.0K",
          "delta": "+12.1%",
          "positive": true
        },
        {
          "label": "Weekly sessions",
          "value": "£74.0K",
          "delta": "-9.8%",
          "positive": false
        },
        {
          "label": "Duration",
          "value": "£103.0K",
          "delta": "+7.7%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "kpi-card-03",
    "name": "KPI Card 3",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 3 — Recurring revenue (3.6m), Total users (4.7m) · Unit: Duration (m/h) · multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Recurring revenue",
          "value": "3.6m",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Total users",
          "value": "4.7m",
          "delta": "+19.2%",
          "positive": true
        },
        {
          "label": "User growth",
          "value": "5.8m",
          "delta": "-1.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "kpi-card-04",
    "name": "KPI Card 4",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 4 — Monthly recurring revenue (472), Users (599) · Unit: Count (#) · footer link, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "footer_link",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly recurring revenue",
          "value": "472",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Users",
          "value": "599",
          "delta": "+19.2%",
          "positive": true
        },
        {
          "label": "User growth",
          "value": "726",
          "delta": "-1.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "kpi-card-05",
    "name": "KPI Card 5",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_delta_bar_card",
    "description": "KPI Card 5 — Monthly active users (43 seats), Monthly sessions (54 seats) · Unit: Seats (#) · prev stat, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "prev_stat",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly active users",
          "value": "43 seats",
          "delta": "400",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "54 seats",
          "delta": "350",
          "positive": true
        },
        {
          "label": "Monthly page views",
          "value": "17 seats",
          "delta": "3,012",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "kpi-card-06",
    "name": "KPI Card 6",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 6 — Daily active users ($144K), Weekly sessions ($173.0K) · Unit: USD ($) · multi col, sort triangles",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "multi_col",
        "sort_triangles"
      ],
      "items": [
        {
          "label": "Daily active users",
          "value": "$144K",
          "delta": "12.1%",
          "positive": true
        },
        {
          "label": "Weekly sessions",
          "value": "$173.0K",
          "delta": "9.8%",
          "positive": false
        },
        {
          "label": "Duration",
          "value": "$202K",
          "delta": "7.7%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "kpi-card-07",
    "name": "KPI Card 7",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_delta_bar_card",
    "description": "KPI Card 7 — Monthly active users (59.7%), Monthly sessions (78.7%) · Unit: Percent (%) · badge, prev stat",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "badge",
        "prev_stat",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly active users",
          "value": "59.7%",
          "delta": "400",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "78.7%",
          "delta": "350",
          "positive": true
        },
        {
          "label": "Monthly page views",
          "value": "33.7%",
          "delta": "3,012",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "kpi-card-08",
    "name": "KPI Card 8",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_delta_bar_card",
    "description": "KPI Card 8 — Monthly active users (232 ms), Monthly sessions (263 ms) · Unit: Latency (ms) · prev stat, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "prev_stat",
        "multi_col",
        "sort_triangles"
      ],
      "items": [
        {
          "label": "Monthly active users",
          "value": "232 ms",
          "delta": "400",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "263 ms",
          "delta": "350",
          "positive": true
        },
        {
          "label": "Monthly page views",
          "value": "54 ms",
          "delta": "3,012",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "kpi-card-09",
    "name": "KPI Card 9",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 9 — Monthly active users (189.0K), Monthly sessions (226.0K) · Unit: Volume (K/M) · accent bar, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "accent_bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly active users",
          "value": "189.0K",
          "delta": "+1.3%"
        },
        {
          "label": "Monthly sessions",
          "value": "226.0K",
          "delta": "+9.1%"
        },
        {
          "label": "Monthly user growth",
          "value": "263.0K",
          "delta": "-4.8%"
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "kpi-card-10",
    "name": "KPI Card 10",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_marker_bar_card",
    "description": "KPI Card 10 — Daily active users (€134.0K), Weekly sessions (€157.0K) · Unit: EUR (€) · status pill, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "status_pill",
        "multi_col"
      ],
      "items": [
        {
          "label": "Daily active users",
          "value": "€134.0K",
          "delta": "within",
          "positive": true
        },
        {
          "label": "Weekly sessions",
          "value": "€157.0K",
          "delta": "critical",
          "positive": false
        },
        {
          "label": "Open issues",
          "value": "€180.0K",
          "delta": "observe"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "kpi-card-11",
    "name": "KPI Card 11",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_marker_bar_card",
    "description": "KPI Card 11 — Europe (2,941 req/s), North America (3,360 req/s) · Unit: Rate (req/s) · status pill, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "status_pill",
        "multi_col"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "2,941 req/s",
          "delta": "observe"
        },
        {
          "label": "North America",
          "value": "3,360 req/s",
          "delta": "within",
          "positive": true
        },
        {
          "label": "Asia",
          "value": "3,779 req/s",
          "delta": "critical",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "kpi-card-12",
    "name": "KPI Card 12",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "Plan overview — Workspaces (580 GB), Dashboards (651 GB) · Unit: Storage (GB) · progress circle, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Plan overview",
      "subtext": "You are currently on the",
      "traits": [
        "progress_circle",
        "multi_col"
      ],
      "items": [
        {
          "label": "Workspaces",
          "value": "580 GB",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Dashboards",
          "value": "651 GB",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Chart widgets",
          "value": "722 GB",
          "delta": "+8.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "kpi-card-13",
    "name": "KPI Card 13",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "KPI Card 13 — HR (99.12%), Marketing (99.25%) · Unit: Uptime SLA (%) · progress circle, footer link",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_circle",
        "footer_link",
        "multi_col"
      ],
      "items": [
        {
          "label": "HR",
          "value": "99.12%",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Marketing",
          "value": "99.25%",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Finance",
          "value": "99.38%",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "kpi-card-14",
    "name": "KPI Card 14",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 14 — Baer Limited (72 pts), QuantData Holding (81 pts) · Unit: Score (/100) · spark, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "spark",
        "multi_col"
      ],
      "items": [
        {
          "label": "Baer Limited",
          "value": "72 pts",
          "delta": "-9.85",
          "positive": false
        },
        {
          "label": "QuantData Holding",
          "value": "81 pts",
          "delta": "+12.10",
          "positive": true
        },
        {
          "label": "Not Normal, Inc.",
          "value": "90 pts",
          "delta": "+7.50",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "kpi-card-15",
    "name": "KPI Card 15",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_bar_quota",
    "description": "KPI Card 15 — Requests (4.7x), Credits (5.4x) · Unit: Multiplier (x) · progress bar, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Requests",
          "value": "4.7x",
          "delta": "10,000"
        },
        {
          "label": "Credits",
          "value": "5.4x",
          "delta": "$1,000"
        },
        {
          "label": "Storage",
          "value": "1.9x",
          "delta": "10GB"
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "kpi-card-16",
    "name": "KPI Card 16",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "Web vitals scores — Performance (£227.0K), Accessibility (£256.0K) · Unit: GBP (£) · progress circle, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Web vitals scores",
      "traits": [
        "progress_circle",
        "multi_col"
      ],
      "items": [
        {
          "label": "Performance",
          "value": "£227.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Accessibility",
          "value": "£256.0K",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "SEO",
          "value": "£45.0K",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "kpi-card-17",
    "name": "KPI Card 17",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 17 — Monthly users (4.9m), Monthly sessions (6.0m) · Unit: Duration (m/h) · area, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "area",
        "multi_col",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "Monthly users",
          "value": "4.9m",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Monthly sessions",
          "value": "6.0m",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Monthly churn (%)",
          "value": "7.1m",
          "delta": "+6.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "kpi-card-18",
    "name": "KPI Card 18",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 18 — Monthly users (1,634), Monthly sessions (1,761) · Unit: Count (#) · area, prev stat",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "area",
        "prev_stat",
        "multi_col",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "Monthly users",
          "value": "1,634",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "1,761",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Monthly churn",
          "value": "1,888",
          "delta": "+8.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "kpi-card-19",
    "name": "KPI Card 19",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 19 — Monthly users (45 seats), Monthly sessions (8 seats) · Unit: Seats (#) · area, prev stat",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "area",
        "prev_stat",
        "multi_col",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "Monthly users",
          "value": "45 seats",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Monthly sessions",
          "value": "8 seats",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Monthly revenue",
          "value": "19 seats",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "kpi-card-20",
    "name": "KPI Card 20",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 20 — ARR Run Rate ($382K), Net Revenue ($411.0K) · Unit: USD ($) · summary list, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$382K",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "Net Revenue",
          "value": "$411.0K",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Gross Profit",
          "value": "$440K",
          "delta": "+7.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "kpi-card-21",
    "name": "KPI Card 21",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "category_bar",
    "description": "KPI Card 21 — Completion tokens (49.3%), Prompt tokens (68.3%) · Unit: Percent (%) · category bar, summary list",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "category_bar",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Completion tokens",
          "value": "49.3%",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Prompt tokens",
          "value": "68.3%",
          "delta": "+11.0%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "kpi-card-22",
    "name": "KPI Card 22",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_bar_quota",
    "description": "KPI Card 22 — Completion token (74 ms), Prompt token (105 ms) · Unit: Latency (ms) · progress bar, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Completion token",
          "value": "74 ms",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Prompt token",
          "value": "105 ms",
          "delta": "+13.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "kpi-card-23",
    "name": "KPI Card 23",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "category_bar",
    "description": "Total sales — Direct sales (165.0K), Retail stores (202.0K) · Unit: Volume (K/M) · category bar, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Total sales",
      "traits": [
        "category_bar",
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "Direct sales",
          "value": "165.0K",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Retail stores",
          "value": "202.0K",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "E-commerce",
          "value": "239.0K",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Wholesale",
          "value": "276.0K",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "kpi-card-24",
    "name": "KPI Card 24",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 24 — EMEA Billings (€288.0K), DACH Subscriptions (€311.0K) · Unit: EUR (€) · multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "EMEA Billings",
          "value": "€288.0K",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "DACH Subscriptions",
          "value": "€311.0K",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "EU Expansion",
          "value": "€24.0K",
          "delta": "+10.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "kpi-card-25",
    "name": "KPI Card 25",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "category_bar",
    "description": "Current Tickets — Ingest Rate (1,095 req/s), GraphQL Queries (1,514 req/s) · Unit: Rate (req/s) · category bar, summary list",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Current Tickets",
      "traits": [
        "category_bar",
        "summary_list",
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "Ingest Rate",
          "value": "1,095 req/s",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "GraphQL Queries",
          "value": "1,514 req/s",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Edge Cache Hits",
          "value": "1,933 req/s",
          "delta": "+3.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "kpi-card-26",
    "name": "KPI Card 26",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "SLA Performance — Vector Index (302 GB), Object Bucket (373 GB) · Unit: Storage (GB) · progress circle, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "SLA Performance",
      "traits": [
        "progress_circle",
        "multi_col"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "302 GB",
          "delta": "+3.0%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "373 GB",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "444 GB",
          "delta": "-6.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "kpi-card-27",
    "name": "KPI Card 27",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "multi_line_chart",
    "description": "Call Volume Trends — API Gateway SLA (99.21%), Auth Cluster (99.34%) · Unit: Uptime SLA (%) · line, multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Call Volume Trends",
      "traits": [
        "line",
        "multi_col"
      ],
      "series": [
        "Today",
        "Yesterday"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.21%",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.34%",
          "delta": "-7.8%",
          "positive": false
        },
        {
          "label": "Edge CDN",
          "value": "99.47%",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "kpi-card-28",
    "name": "KPI Card 28",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 28 — Lighthouse Perf (82 pts), NPS Benchmark (91 pts) · Unit: Score (/100) · multi col",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "subtext": "Cohort Statistics",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Lighthouse Perf",
          "value": "82 pts",
          "delta": "-9.0%",
          "positive": false
        },
        {
          "label": "NPS Benchmark",
          "value": "91 pts",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Security Posture",
          "value": "64 pts",
          "delta": "+3.0%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "kpi-card-29",
    "name": "KPI Card 29",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "Overview — Lead-to-Quote Ratio (3.3x), Project Load (4.0x) · Unit: Multiplier (x)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Overview",
      "traits": [],
      "items": [
        {
          "label": "Lead-to-Quote Ratio",
          "value": "3.3x",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Project Load",
          "value": "4.0x",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Win Probability",
          "value": "4.7x",
          "delta": "+6.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "page-shell-01",
    "name": "Page Shell 01",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report — Today ($59K), Last 7 days ($88.0K) · Unit: USD ($) · tabs, select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "tabs",
        "select",
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "Today",
          "value": "$59K",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Last 7 days",
          "value": "$88.0K",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Last 4 weeks",
          "value": "$117K",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Last 12 months",
          "value": "$146.0K",
          "delta": "+1.2%",
          "positive": true
        }
      ],
      "tabs": [
        "Overview",
        "Detail"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "page-shell-02",
    "name": "Page Shell 02",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report — Daily Active Users (56.0K), Events Ingested (93.0K) · Unit: Volume (K/M) · select, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "select",
        "multi_col",
        "select_native",
        "muted_card"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "56.0K",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Events Ingested",
          "value": "93.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Indexed Docs",
          "value": "130.0K",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "page-shell-03",
    "name": "Page Shell 03",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Overview — Dashboard (99.31%), Workspaces (99.44%) · Unit: Uptime SLA (%) · tabs, select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Overview",
      "traits": [
        "tabs",
        "select",
        "multi_col",
        "select_native",
        "muted_card"
      ],
      "items": [
        {
          "label": "Dashboard",
          "value": "99.31%",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Workspaces",
          "value": "99.44%",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Settings",
          "value": "99.57%",
          "delta": "+1.9%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "page-shell-04",
    "name": "Page Shell 04",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report — Report name (140 ms) · Unit: Latency (ms) · accordion, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "input",
        "accordion",
        "multi_col",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Report name",
          "value": "140 ms",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "page-shell-05",
    "name": "Page Shell 05",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report — Report name (€79.0K) · Unit: EUR (€) · accordion, multi col",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "accordion",
        "multi_col",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Report name",
          "value": "€79.0K",
          "delta": "+11.7%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "page-shell-06",
    "name": "Page Shell 06",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report — Report name (92 pts) · Unit: Score (/100) · select, select native",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "subtext": "Explore and manage your reports",
      "traits": [
        "select",
        "select_native",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Report name",
          "value": "92 pts",
          "delta": "-1.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "donut-chart-01",
    "name": "Donut Chart 1",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Total expenses by category — Travel ($59K), IT & equipment ($88.0K) · Unit: USD ($) · donut, summary list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Total expenses by category",
      "traits": [
        "donut",
        "summary_list"
      ],
      "items": [
        {
          "label": "Travel",
          "value": "$59K",
          "delta": "32.1%"
        },
        {
          "label": "IT & equipment",
          "value": "$88.0K",
          "delta": "19.6%"
        },
        {
          "label": "Training & development",
          "value": "$117K",
          "delta": "18.6%"
        },
        {
          "label": "Office supplies",
          "value": "$146.0K",
          "delta": "15.3%"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "donut-chart-02",
    "name": "Donut Chart 2",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "progress_circle_goal",
    "description": "Sales potential realization ($) — Central Europe (22 seats), North Europe (33 seats) · Unit: Seats (#) · progress circle, summary list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales potential realization ($)",
      "traits": [
        "progress_circle",
        "summary_list",
        "muted_card"
      ],
      "items": [
        {
          "label": "Central Europe",
          "value": "22 seats",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "North Europe",
          "value": "33 seats",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "China",
          "value": "44 seats",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Japan",
          "value": "55 seats",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "donut-chart-03",
    "name": "Donut Chart 3",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Expenses breakdown — Travel ($93K), IT & equipment ($122.0K) · Unit: USD ($) · tabs, donut",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Expenses breakdown",
      "traits": [
        "tabs",
        "donut",
        "summary_list"
      ],
      "items": [
        {
          "label": "Travel",
          "value": "$93K",
          "delta": "32.1%"
        },
        {
          "label": "IT & equipment",
          "value": "$122.0K",
          "delta": "19.6%"
        },
        {
          "label": "Training & development",
          "value": "$151K",
          "delta": "18.6%"
        },
        {
          "label": "Office supplies",
          "value": "$180.0K",
          "delta": "15.3%"
        }
      ],
      "tabs": [
        "By category"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "donut-chart-04",
    "name": "Donut Chart 4",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Expenses breakdown — Real estate (84.4%), Stocks & ETFs (39.4%) · Unit: Percent (%) · tabs, donut",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Expenses breakdown",
      "traits": [
        "tabs",
        "donut",
        "summary_list"
      ],
      "items": [
        {
          "label": "Real estate",
          "value": "84.4%",
          "delta": "80.5%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "39.4%",
          "delta": "9.6%"
        },
        {
          "label": "Bonds",
          "value": "58.4%",
          "delta": "5.4%"
        },
        {
          "label": "Metals",
          "value": "77.4%",
          "delta": "2.8%"
        }
      ],
      "tabs": [
        "By category"
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "donut-chart-05",
    "name": "Donut Chart 5",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Asset allocation — Real estate (163 ms), Stocks & ETFs (194 ms) · Unit: Latency (ms) · tabs, donut",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Asset allocation",
      "traits": [
        "tabs",
        "donut",
        "summary_list",
        "muted_card"
      ],
      "items": [
        {
          "label": "Real estate",
          "value": "163 ms",
          "delta": "80.5%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "194 ms",
          "delta": "9.6%"
        },
        {
          "label": "Bonds",
          "value": "225 ms",
          "delta": "5.4%"
        },
        {
          "label": "Metals",
          "value": "256 ms",
          "delta": "2.8%"
        }
      ],
      "tabs": [
        "By category"
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "donut-chart-06",
    "name": "Donut Chart 6",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Asset allocation — Real estate (132.0K), Stocks & ETFs (169.0K) · Unit: Volume (K/M) · donut, accent bar",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Asset allocation",
      "traits": [
        "donut",
        "accent_bar",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Real estate",
          "value": "132.0K",
          "delta": "84.3%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "169.0K",
          "delta": "10.1%"
        },
        {
          "label": "Cash & cash equivalent",
          "value": "206.0K",
          "delta": "5.6%"
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "donut-chart-07",
    "name": "Donut Chart 7",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Asset allocation — Real estate (€101.0K), Stocks & ETFs (€124.0K) · Unit: EUR (€) · donut, summary list",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Asset allocation",
      "subtext": "Total asset value",
      "traits": [
        "donut",
        "summary_list",
        "multi_col",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Real estate",
          "value": "€101.0K",
          "delta": "84.3%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "€124.0K",
          "delta": "10.1%"
        },
        {
          "label": "Metals",
          "value": "€147.0K",
          "delta": "10.1%"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "grid-list-01",
    "name": "Grid List 1",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Members — Alissia Stone (£32.0K), Emma Bern (£61.0K) · Unit: GBP (£) · summary list, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Members",
      "traits": [
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "value": "£32.0K",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Emma Bern",
          "value": "£61.0K",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Aaron McFlow",
          "value": "£90.0K",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Thomas Palstein",
          "value": "£119.0K",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "grid-list-02",
    "name": "Grid List 2",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Members — Median MTTR (2.9m), Onboarding Time (4.0m) · Unit: Duration (m/h) · summary list, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Members",
      "traits": [
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Median MTTR",
          "value": "2.9m",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Onboarding Time",
          "value": "4.0m",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Avg Session",
          "value": "5.1m",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "grid-list-03",
    "name": "Grid List 3",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "compact_billing_table",
    "description": "Members — Active Workspaces (389), Open Tickets (516) · Unit: Count (#) · tabs, table",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Members",
      "traits": [
        "tabs",
        "table",
        "summary_list",
        "multi_col",
        "muted_card"
      ],
      "columns": [
        "Name",
        "Storage",
        "Users",
        "Last edited",
        "Col 5"
      ],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "389",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "516",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Merged PRs",
          "value": "643",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "grid-list-04",
    "name": "Grid List 4",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations — Google Drive (36 seats), Facebook Ads (47 seats) · Unit: Seats (#) · multi col, brand cards",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "traits": [
        "multi_col",
        "action_button",
        "brand_cards"
      ],
      "items": [
        {
          "label": "Google Drive",
          "delta": "Connected",
          "positive": true,
          "value": "36 seats"
        },
        {
          "label": "Facebook Ads",
          "delta": "Enable",
          "value": "47 seats"
        },
        {
          "label": "Notion",
          "delta": "Enable",
          "value": "10 seats"
        },
        {
          "label": "Slack",
          "delta": "Connected",
          "positive": true,
          "value": "21 seats"
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "grid-list-05",
    "name": "Grid List 5",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations — Google Drive ($127K), Facebook Ads ($156.0K) · Unit: USD ($) · multi col, brand cards",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "traits": [
        "multi_col",
        "action_button",
        "brand_cards"
      ],
      "items": [
        {
          "label": "Google Drive",
          "delta": "Connected",
          "positive": true,
          "value": "$127K"
        },
        {
          "label": "Facebook Ads",
          "delta": "Enable",
          "value": "$156.0K"
        },
        {
          "label": "Notion",
          "delta": "Enable",
          "value": "$185K"
        },
        {
          "label": "Slack",
          "delta": "Connected",
          "positive": true,
          "value": "$214.0K"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "grid-list-06",
    "name": "Grid List 6",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Grid List 6 — total_sales_api (46.6%), top_products_by_units_sold_api (65.6%) · Unit: Percent (%) · badge, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "multi_col",
        "dark_accent",
        "muted_card"
      ],
      "items": [
        {
          "label": "total_sales_api",
          "delta": "live",
          "value": "46.6%"
        },
        {
          "label": "top_products_by_units_sold_api",
          "delta": "inactive",
          "value": "65.6%"
        },
        {
          "label": "top_channels_by_sales_api",
          "delta": "inactive",
          "value": "84.6%"
        },
        {
          "label": "top_locations_by_sales_api",
          "delta": "live",
          "value": "39.6%"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "grid-list-07",
    "name": "Grid List 7",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations — Google Drive (209 ms), Facebook Ads (240 ms) · Unit: Latency (ms) · multi col, muted card",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "subtext": "Installations",
      "traits": [
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "Google Drive",
          "value": "209 ms",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Facebook Ads",
          "value": "240 ms",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Notion",
          "value": "271 ms",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Slack",
          "value": "62 ms",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "grid-list-08",
    "name": "Grid List 8",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations — Google Drive (170.0K), Facebook Ads (207.0K) · Unit: Volume (K/M) · badge, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "subtext": "Installations",
      "traits": [
        "badge",
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "Google Drive",
          "delta": "live",
          "value": "170.0K"
        },
        {
          "label": "Facebook Ads",
          "delta": "live",
          "value": "207.0K"
        },
        {
          "label": "Notion",
          "delta": "live",
          "value": "244.0K"
        },
        {
          "label": "Slack",
          "delta": "live",
          "value": "281.0K"
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "grid-list-09",
    "name": "Grid List 9",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces — Add workspace (€123.0K) · Unit: EUR (€) · tabs, table",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "traits": [
        "tabs",
        "table",
        "badge",
        "summary_list",
        "multi_col",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Add workspace",
          "value": "€123.0K",
          "delta": "-7.5%",
          "positive": false
        }
      ],
      "columns": [
        "Name",
        "Storage",
        "Users",
        "Requests/Limit",
        "Status"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "grid-list-10",
    "name": "Grid List 10",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Most recent reports — Revenue – By employee and role (2,730 req/s), Active users – Today (3,149 req/s) · Unit: Rate (req/s) · multi col, pill pager",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Most recent reports",
      "traits": [
        "multi_col",
        "pill_pager",
        "muted_card"
      ],
      "items": [
        {
          "label": "Revenue – By employee and role",
          "value": "2,730 req/s",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Active users – Today",
          "value": "3,149 req/s",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Product Sales – Quarterly Report",
          "value": "3,568 req/s",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "Customer Feedback – Survey Results",
          "value": "3,987 req/s",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "grid-list-11",
    "name": "Grid List 11",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Most recent reports — Revenue – By employee and role (537 GB), Active users – Today (608 GB) · Unit: Storage (GB) · multi col, pill pager",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Most recent reports",
      "traits": [
        "multi_col",
        "pill_pager",
        "muted_card"
      ],
      "items": [
        {
          "label": "Revenue – By employee and role",
          "value": "537 GB",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Active users – Today",
          "value": "608 GB",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Product Sales – Quarterly Report",
          "value": "679 GB",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Customer Feedback – Survey Results",
          "value": "750 GB",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "grid-list-12",
    "name": "Grid List 12",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Most recent reports — User A (99.94%), User B (99.18%) · Unit: Uptime SLA (%) · footer link, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Most recent reports",
      "traits": [
        "footer_link",
        "multi_col",
        "pill_pager",
        "muted_card"
      ],
      "items": [
        {
          "label": "User A",
          "value": "99.94%",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "User B",
          "value": "99.18%",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "User C",
          "value": "99.31%",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "User D",
          "value": "99.44%",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "grid-list-13",
    "name": "Grid List 13",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "progress_circle_goal",
    "description": "Orders — Paris, France (97 pts), Zurich, Switzerland (70 pts) · Unit: Score (/100) · tabs, progress circle",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Orders",
      "subtext": "Check status of recent orders",
      "traits": [
        "tabs",
        "progress_circle",
        "badge",
        "summary_list",
        "muted_card",
        "icon_outlined"
      ],
      "items": [
        {
          "label": "Paris, France",
          "value": "97 pts",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Zurich, Switzerland",
          "value": "70 pts",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Frankfurt, Germany",
          "value": "79 pts",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "St. Gallen, Switzerland",
          "value": "88 pts",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "grid-list-14",
    "name": "Grid List 14",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "progress_circle_goal",
    "description": "Orders — Paris, France (4.2x), Zurich, Switzerland (4.9x) · Unit: Multiplier (x) · tabs, progress circle",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Orders",
      "subtext": "Check status of recent orders",
      "traits": [
        "tabs",
        "progress_circle",
        "badge",
        "summary_list",
        "muted_card",
        "icon_outlined",
        "icon_filled"
      ],
      "items": [
        {
          "label": "Paris, France",
          "value": "4.2x",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Zurich, Switzerland",
          "value": "4.9x",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Frankfurt, Germany",
          "value": "1.4x",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "St. Gallen, Switzerland",
          "value": "2.1x",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "grid-list-15",
    "name": "Grid List 15",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Workspaces — users (£214.0K), storage (£243.0K) · Unit: GBP (£) · tabs, switch",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "traits": [
        "tabs",
        "switch",
        "input",
        "badge",
        "summary_list",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "users",
          "value": "£214.0K",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "storage",
          "value": "£243.0K",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "lastEdited",
          "value": "£32.0K",
          "delta": "+1.9%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "bar-chart-01",
    "name": "Bar Chart 1",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales overview — Show same period last year ($59K) · Unit: USD ($) · switch, bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales overview",
      "traits": [
        "switch",
        "bar"
      ],
      "items": [
        {
          "label": "Show same period last year",
          "value": "$59K",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "bar-chart-02",
    "name": "Bar Chart 2",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales breakdown by regions — Europe (2.9m), Asia (4.0m) · Unit: Duration (m/h) · bar, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales breakdown by regions",
      "subtext": "Check sales of top 3 regions over time",
      "traits": [
        "bar",
        "summary_list",
        "multi_col",
        "stacked"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "2.9m",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Asia",
          "value": "4.0m",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "North America",
          "value": "5.1m",
          "delta": "+12.4%",
          "positive": true
        }
      ],
      "tabs": [
        "Europe",
        "Asia",
        "North America"
      ],
      "series": [
        "Europe",
        "Asia",
        "North America"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "bar-chart-03",
    "name": "Bar Chart 3",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales overview — Active Workspaces (389), Open Tickets (516) · Unit: Count (#) · bar, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales overview",
      "subtext": "This year",
      "traits": [
        "bar",
        "summary_list"
      ],
      "series": [
        "Last Year",
        "This Year"
      ],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "389",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "516",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Merged PRs",
          "value": "643",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "bar-chart-04",
    "name": "Bar Chart 4",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Online payments — Successful (36 seats), Refunded (47 seats) · Unit: Seats (#) · tabs, bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Online payments",
      "traits": [
        "tabs",
        "bar",
        "summary_list",
        "muted_card",
        "stacked"
      ],
      "items": [
        {
          "label": "Successful",
          "value": "36 seats",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Refunded",
          "value": "47 seats",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Fraudulent",
          "value": "10 seats",
          "delta": "-4.0%",
          "positive": false
        }
      ],
      "series": [
        "Successful",
        "Refunded",
        "Fraudulent"
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "bar-chart-05",
    "name": "Bar Chart 5",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Online payments — Successful ($127K), Refunded ($156.0K) · Unit: USD ($) · tabs, bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Online payments",
      "traits": [
        "tabs",
        "bar",
        "summary_list",
        "stacked"
      ],
      "items": [
        {
          "label": "Successful",
          "value": "$127K",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Refunded",
          "value": "$156.0K",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Fraudulent",
          "value": "$185K",
          "delta": "+6.1%",
          "positive": true
        }
      ],
      "series": [
        "Successful",
        "Refunded",
        "Fraudulent"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "bar-chart-06",
    "name": "Bar Chart 6",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales breakdown by regions — Europe (46.6%), Asia (65.6%) · Unit: Percent (%) · radio, bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales breakdown by regions",
      "subtext": "Check sales of top 3 regions",
      "traits": [
        "radio",
        "bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "46.6%",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Asia",
          "value": "65.6%",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "North America",
          "value": "84.6%",
          "delta": "+8.2%",
          "positive": true
        }
      ],
      "tabs": [
        "Europe",
        "Asia",
        "North America"
      ],
      "series": [
        "Sales"
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "bar-chart-07",
    "name": "Bar Chart 7",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Average BPM — p95 Read Latency (209 ms), Auth Token TTFT (240 ms) · Unit: Latency (ms) · bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Average BPM",
      "traits": [
        "bar"
      ],
      "items": [
        {
          "label": "p95 Read Latency",
          "value": "209 ms",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "Auth Token TTFT",
          "value": "240 ms",
          "delta": "-5.4%",
          "positive": false
        },
        {
          "label": "DB Query p99",
          "value": "271 ms",
          "delta": "+7.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "bar-chart-08",
    "name": "Bar Chart 8",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Requests — Successful requests (170.0K), Errors (207.0K) · Unit: Volume (K/M) · bar, footer link",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Requests",
      "traits": [
        "bar",
        "footer_link",
        "summary_list",
        "stacked"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "170.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Errors",
          "value": "207.0K",
          "delta": "-8.9%",
          "positive": false
        }
      ],
      "series": [
        "Successful requests",
        "Errors"
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "bar-chart-09",
    "name": "Bar Chart 9",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Requests — Successful requests (€123.0K), Errors (€146.0K) · Unit: EUR (€) · tabs, bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Requests",
      "subtext": "Updated just now",
      "traits": [
        "tabs",
        "bar",
        "footer_link",
        "summary_list",
        "stacked"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "€123.0K",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Errors",
          "value": "€146.0K",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Online shop",
          "value": "€169.0K",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Blog",
          "value": "€192.0K",
          "delta": "-5.4%",
          "positive": false
        }
      ],
      "tabs": [
        "Ratio",
        "Successful requests",
        "Errors"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "bar-chart-10",
    "name": "Bar Chart 10",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Page Views — Timeframe (2,730 req/s), Throughput (3,149 req/s) · Unit: Rate (req/s) · bar, interactive tooltip",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Page Views",
      "traits": [
        "bar",
        "interactive_tooltip",
        "action_button",
        "input"
      ],
      "items": [
        {
          "label": "Timeframe",
          "value": "2,730 req/s",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Throughput",
          "value": "3,149 req/s",
          "delta": "+13.1%",
          "positive": true
        }
      ],
      "series": [
        "Page Views"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "bar-chart-11",
    "name": "Bar Chart 11",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Bidder density — Timeframe (537 GB), Throughput (608 GB) · Unit: Storage (GB) · bar, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Bidder density",
      "traits": [
        "bar",
        "summary_list",
        "status_pill",
        "multi_col",
        "interactive_tooltip",
        "muted_card"
      ],
      "items": [
        {
          "label": "Timeframe",
          "value": "537 GB",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Throughput",
          "value": "608 GB",
          "delta": "-2.6%",
          "positive": false
        }
      ],
      "series": [
        "Density"
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "bar-chart-12",
    "name": "Bar Chart 12",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "ESG impact — API Gateway SLA (99.94%), Auth Cluster (99.18%) · Unit: Uptime SLA (%) · bar, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "ESG impact",
      "traits": [
        "bar",
        "summary_list",
        "multi_col",
        "dark_accent",
        "muted_card",
        "percent_stack"
      ],
      "series": [
        "Addressed",
        "Unrealized"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.94%",
          "delta": "-9.0%",
          "positive": false
        },
        {
          "label": "Auth Cluster",
          "value": "99.18%",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.31%",
          "delta": "+3.0%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "chart-tooltip-01",
    "name": "Chart Tooltip 1",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 1 — ARR Run Rate ($59K), Net Revenue ($88.0K) · Unit: USD ($) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "subtext": "Oct 2024",
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Running"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$59K",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Net Revenue",
          "value": "$88.0K",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "Gross Profit",
          "value": "$117K",
          "delta": "+8.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "chart-tooltip-02",
    "name": "Chart Tooltip 2",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 2 — Conversion Rate (58.2%), Net Retention (77.2%) · Unit: Percent (%) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "subtext": "Oct 2024",
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Running"
      ],
      "items": [
        {
          "label": "Conversion Rate",
          "value": "58.2%",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Net Retention",
          "value": "77.2%",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Gross Margin",
          "value": "32.2%",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "chart-tooltip-03",
    "name": "Chart Tooltip 3",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 3 — p95 Read Latency (117 ms), Auth Token TTFT (148 ms) · Unit: Latency (ms) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "series": [
        "Running"
      ],
      "items": [
        {
          "label": "p95 Read Latency",
          "value": "117 ms",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Auth Token TTFT",
          "value": "148 ms",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "DB Query p99",
          "value": "179 ms",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "chart-tooltip-04",
    "name": "Chart Tooltip 4",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 4 — Daily Active Users (94.0K), Events Ingested (131.0K) · Unit: Volume (K/M) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "action_button",
        "stacked"
      ],
      "series": [
        "completed",
        "in progress",
        "on hold"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "94.0K",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "Events Ingested",
          "value": "131.0K",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Indexed Docs",
          "value": "168.0K",
          "delta": "+7.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "chart-tooltip-05",
    "name": "Chart Tooltip 5",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 5 — EMEA Billings (€79.0K), DACH Subscriptions (€102.0K) · Unit: EUR (€) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "action_button",
        "stacked"
      ],
      "series": [
        "completed",
        "in progress"
      ],
      "items": [
        {
          "label": "EMEA Billings",
          "value": "€79.0K",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "DACH Subscriptions",
          "value": "€102.0K",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "EU Expansion",
          "value": "€125.0K",
          "delta": "+10.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "chart-tooltip-06",
    "name": "Chart Tooltip 6",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 6 — Ingest Rate (1,886 req/s), GraphQL Queries (2,305 req/s) · Unit: Rate (req/s) · bar, prev stat",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "sales"
      ],
      "items": [
        {
          "label": "Ingest Rate",
          "value": "1,886 req/s",
          "delta": "+10.2%",
          "positive": true
        },
        {
          "label": "GraphQL Queries",
          "value": "2,305 req/s",
          "delta": "+2.4%",
          "positive": true
        },
        {
          "label": "Edge Cache Hits",
          "value": "2,724 req/s",
          "delta": "-4.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "chart-tooltip-07",
    "name": "Chart Tooltip 7",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 7 — Vector Index (365 GB), Object Bucket (436 GB) · Unit: Storage (GB) · bar, prev stat",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "sales"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "365 GB",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "436 GB",
          "delta": "-5.4%",
          "positive": false
        },
        {
          "label": "Audit Logs",
          "value": "507 GB",
          "delta": "+7.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "chart-tooltip-08",
    "name": "Chart Tooltip 8",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 8 — API Gateway SLA (99.66%), Auth Cluster (99.79%) · Unit: Uptime SLA (%) · progress circle, bar",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_circle",
        "bar",
        "sort_chevrons",
        "action_button"
      ],
      "series": [
        "completed",
        "in progress",
        "on hold"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.66%",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "Auth Cluster",
          "value": "99.79%",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.92%",
          "delta": "+10.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "chart-tooltip-09",
    "name": "Chart Tooltip 9",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 9 — Lighthouse Perf (89 pts), NPS Benchmark (62 pts) · Unit: Score (/100) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Revenue",
        "Profit"
      ],
      "items": [
        {
          "label": "Lighthouse Perf",
          "value": "89 pts",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "NPS Benchmark",
          "value": "62 pts",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Security Posture",
          "value": "71 pts",
          "delta": "+3.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "chart-tooltip-10",
    "name": "Chart Tooltip 10",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Effort — LTV / CAC Ratio (2.2x), Cache Speedup (2.9x) · Unit: Multiplier (x) · progress circle, bar",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "heading": "Effort",
      "traits": [
        "progress_circle",
        "bar",
        "sort_chevrons",
        "action_button"
      ],
      "series": [
        "bpm"
      ],
      "items": [
        {
          "label": "LTV / CAC Ratio",
          "value": "2.2x",
          "delta": "+3.0%",
          "positive": true
        },
        {
          "label": "Cache Speedup",
          "value": "2.9x",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "ROAS Efficiency",
          "value": "3.6x",
          "delta": "-6.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "chart-tooltip-11",
    "name": "Chart Tooltip 11",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 11 — UK Enterprise (£162.0K), London Pipeline (£191.0K) · Unit: GBP (£) · bar, prev stat",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Running"
      ],
      "items": [
        {
          "label": "UK Enterprise",
          "value": "£162.0K",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "London Pipeline",
          "value": "£191.0K",
          "delta": "-7.8%",
          "positive": false
        },
        {
          "label": "Fintech GMV",
          "value": "£220.0K",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "chart-tooltip-12",
    "name": "Chart Tooltip 12",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 12 — Median MTTR (9.9m), Onboarding Time (2.5m) · Unit: Duration (m/h) · bar, prev stat",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat",
        "sort_chevrons",
        "dark_accent",
        "action_button",
        "stacked"
      ],
      "series": [
        "Running"
      ],
      "items": [
        {
          "label": "Median MTTR",
          "value": "9.9m",
          "delta": "-9.0%",
          "positive": false
        },
        {
          "label": "Onboarding Time",
          "value": "2.5m",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Avg Session",
          "value": "3.6m",
          "delta": "+3.0%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "chart-tooltip-13",
    "name": "Chart Tooltip 13",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 13 — Active Workspaces (1,219), Open Tickets (1,346) · Unit: Count (#) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Running"
      ],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "1,219",
          "delta": "+2.4%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "1,346",
          "delta": "+4.2%",
          "positive": true
        },
        {
          "label": "Merged PRs",
          "value": "1,473",
          "delta": "+6.0%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "chart-tooltip-14",
    "name": "Chart Tooltip 14",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 14 — Admin Seats (10 seats), Creator Licenses (21 seats) · Unit: Seats (#) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Running",
        "Cycling"
      ],
      "items": [
        {
          "label": "Admin Seats",
          "value": "10 seats",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Creator Licenses",
          "value": "21 seats",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Viewer Seats",
          "value": "32 seats",
          "delta": "-9.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "chart-tooltip-15",
    "name": "Chart Tooltip 15",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 15 — ARR Run Rate ($297K), Net Revenue ($326.0K) · Unit: USD ($) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Running",
        "Cycling"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$297K",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "Net Revenue",
          "value": "$326.0K",
          "delta": "-10.2%",
          "positive": false
        },
        {
          "label": "Gross Profit",
          "value": "$355K",
          "delta": "+2.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "chart-tooltip-16",
    "name": "Chart Tooltip 16",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 16 — Conversion Rate (48.7%), Net Retention (67.7%) · Unit: Percent (%) · bar, prev stat",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Revenue"
      ],
      "items": [
        {
          "label": "Conversion Rate",
          "value": "48.7%",
          "delta": "-1.8%",
          "positive": false
        },
        {
          "label": "Net Retention",
          "value": "67.7%",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "Gross Margin",
          "value": "86.7%",
          "delta": "+5.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "chart-tooltip-17",
    "name": "Chart Tooltip 17",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 17 — p95 Read Latency (199 ms), Auth Token TTFT (230 ms) · Unit: Latency (ms) · progress circle, bar",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_circle",
        "bar",
        "sort_chevrons",
        "dark_accent",
        "action_button"
      ],
      "series": [
        "Revenue"
      ],
      "items": [
        {
          "label": "p95 Read Latency",
          "value": "199 ms",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Auth Token TTFT",
          "value": "230 ms",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "DB Query p99",
          "value": "261 ms",
          "delta": "+8.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "chart-tooltip-18",
    "name": "Chart Tooltip 18",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 18 — Europe (70.0K), Asia (107.0K) · Unit: Volume (K/M) · category bar, bar",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "category_bar",
        "bar",
        "summary_list",
        "sort_chevrons",
        "muted_card",
        "action_button",
        "stacked"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "70.0K",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Asia",
          "value": "107.0K",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "North America",
          "value": "144.0K",
          "delta": "+8.2%",
          "positive": true
        }
      ],
      "series": [
        "sales"
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "chart-tooltip-19",
    "name": "Chart Tooltip 19",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 19 — Europe (€233.0K), Asia (€256.0K) · Unit: EUR (€) · bar, donut",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "donut",
        "summary_list",
        "sort_chevrons",
        "action_button"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "€233.0K",
          "delta": "23.9%"
        },
        {
          "label": "Asia",
          "value": "€256.0K",
          "delta": "29.9%"
        },
        {
          "label": "North America",
          "value": "€279.0K",
          "delta": "46.1%"
        }
      ],
      "series": [
        "sales"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "chart-tooltip-20",
    "name": "Chart Tooltip 20",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 20 — Europe (4,840 req/s), Asia (5,259 req/s) · Unit: Rate (req/s) · bar, donut",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "donut",
        "summary_list",
        "sort_chevrons",
        "action_button",
        "stacked"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "4,840 req/s",
          "delta": "23.9%"
        },
        {
          "label": "Asia",
          "value": "5,259 req/s",
          "delta": "29.9%"
        },
        {
          "label": "North America",
          "value": "878 req/s",
          "delta": "46.1%"
        }
      ],
      "series": [
        "sales"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "chart-tooltip-21",
    "name": "Chart Tooltip 21",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 21 — Vector Index (87 GB), Object Bucket (158 GB) · Unit: Storage (GB) · bar, sort chevrons",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "sort_chevrons",
        "action_button",
        "stacked"
      ],
      "series": [
        "completed",
        "in progress",
        "on hold"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "87 GB",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "158 GB",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "229 GB",
          "delta": "+10.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "billing-usage-01",
    "name": "Billing Usage 1",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Settings — ARR Run Rate ($59K), Net Revenue ($88.0K) · Unit: USD ($) · tabs, footer link",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Settings",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "footer_link",
        "multi_col",
        "muted_card"
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$59K",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Net Revenue",
          "value": "$88.0K",
          "delta": "+6.6%",
          "positive": true
        },
        {
          "label": "Gross Profit",
          "value": "$117K",
          "delta": "+8.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "billing-usage-02",
    "name": "Billing Usage 2",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Settings — Dismiss ($76K) · Unit: USD ($) · tabs, badge",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Settings",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "badge",
        "summary_list",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Dismiss",
          "value": "$76K",
          "delta": "+5.4%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "billing-usage-03",
    "name": "Billing Usage 3",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Billing — Conversion Rate (71.3%), Net Retention (90.3%) · Unit: Percent (%) · tabs, progress bar",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Billing",
      "subtext": "Update your payment information or switch plans according to your needs",
      "traits": [
        "tabs",
        "progress_bar",
        "multi_col",
        "action_button"
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ],
      "items": [
        {
          "label": "Conversion Rate",
          "value": "71.3%",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Net Retention",
          "value": "90.3%",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Gross Margin",
          "value": "45.3%",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "billing-usage-04",
    "name": "Billing Usage 4",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General — Team Seats (140 ms), Query Caching (4 GB) (171 ms) · Unit: Latency (ms) · tabs, table",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "table",
        "bulk_checkbox",
        "action_button"
      ],
      "items": [
        {
          "label": "Team Seats",
          "value": "140 ms",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Query Caching (4 GB)",
          "value": "171 ms",
          "delta": "+13.1%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ],
      "columns": [
        "Item",
        "Quantity",
        "Unit price",
        "Price",
        "Total"
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "billing-usage-05",
    "name": "Billing Usage 5",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General — Starter plan (113.0K), Storage used (150.0K) · Unit: Volume (K/M) · tabs, progress bar",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "progress_bar",
        "summary_list",
        "muted_card"
      ],
      "items": [
        {
          "label": "Starter plan",
          "value": "113.0K",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Storage used",
          "value": "150.0K",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Users",
          "value": "187.0K",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Query super caching (EU-Central 1)",
          "value": "224.0K",
          "delta": "+9.6%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Settings",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "billing-usage-06",
    "name": "Billing Usage 6",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General — Spend management enabled (€90.0K), Spend management disabled (€113.0K) · Unit: EUR (€) · tabs, switch",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "switch",
        "input",
        "progress_circle",
        "progress_bar",
        "badge",
        "footer_link",
        "summary_list",
        "multi_col",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Spend management enabled",
          "value": "€90.0K",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Spend management disabled",
          "value": "€113.0K",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Set amount ($)",
          "value": "€136.0K",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "Update",
          "value": "€159.0K",
          "delta": "-11.7%",
          "positive": false
        }
      ],
      "tabs": [
        "Account details",
        "Settings",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "billing-usage-07",
    "name": "Billing Usage 7",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General — Team seats (2,097 req/s), Storage (2,516 req/s) · Unit: Rate (req/s) · switch, progress circle",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your workspace, team members and notifications.",
      "traits": [
        "switch",
        "input",
        "progress_circle",
        "footer_link",
        "multi_col",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Team seats",
          "value": "2,097 req/s",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Storage",
          "value": "2,516 req/s",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Requests",
          "value": "2,935 req/s",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "billing-usage-08",
    "name": "Billing Usage 8",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Plan configurator — Vector Index (408 GB), Object Bucket (479 GB) · Unit: Storage (GB) · slider, table",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan configurator",
      "subtext": "Customize your plan with flexible options to meet your needs",
      "traits": [
        "slider",
        "table",
        "action_button"
      ],
      "columns": [
        "Product",
        "Charge"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "408 GB",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "Object Bucket",
          "value": "479 GB",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "550 GB",
          "delta": "+10.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "billing-usage-09",
    "name": "Billing Usage 9",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Create a new compute cluster — Ohio (us-east-2) (99.73%), N. Virginia (us-east-1) (99.86%) · Unit: Uptime SLA (%) · select, slider",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create a new compute cluster",
      "subtext": "You have full control over the resources provisioned.",
      "traits": [
        "select",
        "input",
        "slider",
        "radio",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Ohio (us-east-2)",
          "value": "99.73%",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "N. Virginia (us-east-1)",
          "value": "99.86%",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Oregon (us-west-2)",
          "value": "99.10%",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Frankfurt (eu-central-1)",
          "value": "99.23%",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "billing-usage-10",
    "name": "Billing Usage 10",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Create a partition — System (64 pts), Data (73 pts) · Unit: Score (/100) · slider, badge",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create a partition",
      "subtext": "Create databases and stores that you can connect to your team's",
      "traits": [
        "input",
        "slider",
        "badge",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "System",
          "value": "64 pts",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Data",
          "value": "73 pts",
          "delta": "+13.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "form-layout-01",
    "name": "Form Layout 1",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Register to workspace — Address (Step 1), City (Step 2) · Unit: Workflow / UI",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Register to workspace",
      "subtext": "Take a few moments to register for your company's workspace",
      "traits": [
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Address",
          "value": "Step 1",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "City",
          "value": "Step 2",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "State",
          "value": "Step 3",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Postal code",
          "value": "Step 4",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "form-layout-02",
    "name": "Form Layout 2",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Personal information — First name (Step 1), Last name (Step 2) · Unit: Workflow / UI · select, textarea",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Personal information",
      "subtext": "Roles can only be changed by system admin.",
      "traits": [
        "select",
        "input",
        "textarea",
        "radio",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "First name",
          "value": "Step 1",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Last name",
          "value": "Step 2",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Email",
          "value": "Step 3",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Birth year",
          "value": "Step 4",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "form-layout-03",
    "name": "Form Layout 3",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Personal information — First name (Step 1), Last name (Step 2) · Unit: Workflow / UI · select, textarea (#03)",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Personal information",
      "subtext": "Roles can only be changed by system admin.",
      "traits": [
        "select",
        "input",
        "textarea",
        "checkbox",
        "summary_list",
        "multi_col",
        "bulk_checkbox",
        "action_button"
      ],
      "items": [
        {
          "label": "First name",
          "value": "Step 1",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Last name",
          "value": "Step 2",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Email",
          "value": "Step 3",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Birth year",
          "value": "Step 4",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "form-layout-04",
    "name": "Form Layout 4",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Apply for early access — Starter (Step 1), Premium (Step 2) · Unit: Workflow / UI · select, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Apply for early access",
      "subtext": "Select a workspace package",
      "traits": [
        "select",
        "input",
        "radio",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Starter",
          "value": "Step 1",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Premium",
          "value": "Step 2",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Enterprise",
          "value": "Step 3",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "form-layout-05",
    "name": "Form Layout 5",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Apply for early access — Starter (Step 1), Premium (Step 2) · Unit: Workflow / UI · select, radio (#05)",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Apply for early access",
      "subtext": "Includes",
      "traits": [
        "select",
        "input",
        "radio",
        "summary_list",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Starter",
          "value": "Step 1",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Premium",
          "value": "Step 2",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Enterprise",
          "value": "Step 3",
          "delta": "+6.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "form-layout-06",
    "name": "Form Layout 6",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Create new workspace — recommended (Step 1), Organization (Step 2) · Unit: Workflow / UI · select, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Create new workspace",
      "subtext": "For best performance, choose a region closest to your",
      "traits": [
        "select",
        "input",
        "radio",
        "badge",
        "footer_link",
        "summary_list",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "recommended",
          "value": "Step 1",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Organization",
          "value": "Step 2",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Acme, Inc.",
          "value": "Step 3",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "Hero Labs",
          "value": "Step 4",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "account-and-user-management-01",
    "name": "Account and User Management 1",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Settings — Update email address ($59K), Update email ($88.0K) · Unit: USD ($) · tabs",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Settings",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "input",
        "action_button"
      ],
      "items": [
        {
          "label": "Update email address",
          "value": "$59K",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Update email",
          "value": "$88.0K",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Current password",
          "value": "$117K",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "New password",
          "value": "$146.0K",
          "delta": "+1.2%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "account-and-user-management-02",
    "name": "Account and User Management 2",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Enable test mode ($76K), Save settings ($105.0K) · Unit: USD ($) · tabs, switch",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "switch",
        "footer_link",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Enable test mode",
          "value": "$76K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Save settings",
          "value": "$105.0K",
          "delta": "-8.9%",
          "positive": false
        }
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Details"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "account-and-user-management-03",
    "name": "Account and User Management 3",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Upgrade plan (71.3%) · Unit: Percent (%) · tabs, switch",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "switch",
        "footer_link",
        "callout",
        "action_button"
      ],
      "items": [
        {
          "label": "Upgrade plan",
          "value": "71.3%",
          "delta": "-7.5%",
          "positive": false
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Add-Ons"
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "account-and-user-management-04",
    "name": "Account and User Management 4",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Upgrade plan (140 ms) · Unit: Latency (ms) · tabs, switch",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "switch",
        "footer_link",
        "callout",
        "action_button"
      ],
      "items": [
        {
          "label": "Upgrade plan",
          "value": "140 ms",
          "delta": "+9.6%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Add-Ons"
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "account-and-user-management-05",
    "name": "Account and User Management 5",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Name (113.0K), Default model (150.0K) · Unit: Volume (K/M) · tabs, select",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "select",
        "input",
        "checkbox",
        "badge",
        "bulk_checkbox",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Name",
          "value": "113.0K",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Default model",
          "value": "150.0K",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Training cycle",
          "value": "187.0K",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Every 24 hours",
          "value": "224.0K",
          "delta": "+9.6%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Settings",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "account-and-user-management-06",
    "name": "Account and User Management 6",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Alissia Stone (€90.0K), Emma Bern (€113.0K) · Unit: EUR (€) · tabs, table",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "table",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "delta": "Admin",
          "value": "€90.0K"
        },
        {
          "label": "Emma Bern",
          "delta": "Guest",
          "value": "€113.0K"
        },
        {
          "label": "Aaron Wave",
          "delta": "Guest",
          "value": "€136.0K"
        },
        {
          "label": "Thomas Palstein",
          "delta": "Member",
          "value": "€159.0K"
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ],
      "columns": [
        "Member",
        "Users",
        "Role",
        "Col 4"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "account-and-user-management-07",
    "name": "Account and User Management 7",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Alissia Stone (2,097 req/s), Emma Bern (2,516 req/s) · Unit: Rate (req/s) · tabs, summary list",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "summary_list",
        "pill_pager",
        "action_button"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "value": "2,097 req/s",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Emma Bern",
          "value": "2,516 req/s",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Aaron Wave",
          "value": "2,935 req/s",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Thomas Palstein",
          "value": "3,354 req/s",
          "delta": "+1.2%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "account-and-user-management-08",
    "name": "Account and User Management 8",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Alissia Stone (408 GB), Emma Bern (479 GB) · Unit: Storage (GB) · tabs, select",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your workspace, team members and notifications.",
      "traits": [
        "tabs",
        "select",
        "input",
        "table",
        "footer_link",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "delta": "Admin",
          "value": "408 GB"
        },
        {
          "label": "Emma Bern",
          "delta": "Guest",
          "value": "479 GB"
        },
        {
          "label": "Aaron Wave",
          "delta": "Guest",
          "value": "550 GB"
        },
        {
          "label": "Thomas Palstein",
          "delta": "Member",
          "value": "621 GB"
        }
      ],
      "tabs": [
        "Existing users",
        "Pending invitations"
      ],
      "columns": [
        "Member",
        "Email",
        "Role",
        "Col 4",
        "Member"
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "account-and-user-management-09",
    "name": "Account and User Management 9",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Alissia Stone (99.73%), Emma Bern (99.86%) · Unit: Uptime SLA (%) · tabs, select",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "select",
        "input",
        "table",
        "footer_link",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "delta": "Admin",
          "value": "99.73%"
        },
        {
          "label": "Emma Bern",
          "delta": "Guest",
          "value": "99.86%"
        },
        {
          "label": "Aaron Wave",
          "delta": "Guest",
          "value": "99.10%"
        },
        {
          "label": "Thomas Palstein",
          "delta": "Member",
          "value": "99.23%"
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ],
      "columns": [
        "Member",
        "Email",
        "Role",
        "Col 4"
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "account-and-user-management-10",
    "name": "Account and User Management 10",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Create workspace — max@company.com (64 pts), john@company.com (73 pts) · Unit: Score (/100) · summary list, row actions",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create workspace",
      "subtext": "Workspaces are shared environments where teams can connect to data",
      "traits": [
        "input",
        "summary_list",
        "row_actions",
        "action_button"
      ],
      "items": [
        {
          "label": "max@company.com",
          "value": "64 pts",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "john@company.com",
          "value": "73 pts",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "emma@company.com",
          "value": "82 pts",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "account-and-user-management-11",
    "name": "Account and User Management 11",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Account details — First name (2.7x), Last name (3.4x) · Unit: Multiplier (x) · checkbox, bulk checkbox",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Account details",
      "subtext": "Update personal information used for account management and billing.",
      "traits": [
        "input",
        "checkbox",
        "bulk_checkbox",
        "action_button"
      ],
      "items": [
        {
          "label": "First name",
          "value": "2.7x",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Last name",
          "value": "3.4x",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Email",
          "value": "4.1x",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Address",
          "value": "4.8x",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "account-and-user-management-12",
    "name": "Account and User Management 12",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Invite members — Max Miller (£175.0K), Lena Wave (£204.0K) · Unit: GBP (£) · select, badge",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Invite members",
      "subtext": "Add new team members to your workspace. Please consider your",
      "traits": [
        "select",
        "input",
        "badge",
        "summary_list",
        "row_actions",
        "action_button"
      ],
      "items": [
        {
          "label": "Max Miller",
          "delta": "member",
          "value": "£175.0K"
        },
        {
          "label": "Lena Wave",
          "delta": "member",
          "value": "£204.0K"
        },
        {
          "label": "Emma Ross",
          "delta": "member",
          "value": "£233.0K"
        },
        {
          "label": "Tom Crown",
          "value": "£22.0K",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "account-and-user-management-13",
    "name": "Account and User Management 13",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General — Lena Stone (2.1m), John Miller (3.2m) · Unit: Duration (m/h) · tabs, select",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "select",
        "summary_list",
        "multi_col",
        "row_actions",
        "action_button"
      ],
      "items": [
        {
          "label": "Lena Stone",
          "value": "2.1m",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "John Miller",
          "value": "3.2m",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Emma Crombie",
          "value": "4.3m",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Sarah Johnson",
          "value": "5.4m",
          "delta": "+1.2%",
          "positive": true
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "account-and-user-management-14",
    "name": "Account and User Management 14",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Users — Emma Stone (1,302), Alissia McCalister (1,429) · Unit: Count (#) · select, summary list",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Users",
      "subtext": "Workspace administrators can add, manage, and remove users.",
      "traits": [
        "select",
        "summary_list",
        "action_menu",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Emma Stone",
          "delta": "viewer",
          "value": "1,302"
        },
        {
          "label": "Alissia McCalister",
          "delta": "viewer",
          "value": "1,429"
        },
        {
          "label": "Emily Luisa Bernacle",
          "delta": "member",
          "value": "1,556"
        },
        {
          "label": "Aaron Wave",
          "delta": "contributor",
          "value": "1,683"
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "account-and-user-management-15",
    "name": "Account and User Management 15",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Account and User Management 15 — policy_overview.xlsx (17 seats), employee_guidelines.xlsx (28 seats) · Unit: Seats (#) · accordion, multi col",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "traits": [
        "accordion",
        "multi_col",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "policy_overview.xlsx",
          "delta": "OK",
          "value": "17 seats"
        },
        {
          "label": "employee_guidelines.xlsx",
          "delta": "Needs update",
          "value": "28 seats"
        },
        {
          "label": "compliance_checklist.xlsx",
          "delta": "In audit",
          "value": "39 seats"
        },
        {
          "label": "certification_records.xlsx",
          "delta": "OK",
          "value": "50 seats"
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "area-chart-01",
    "name": "Area Chart 1",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Follower metrics — Organic (2.2m), Sponsored (3.3m) · Unit: Duration (m/h) · area, summary list",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Follower metrics",
      "traits": [
        "area",
        "summary_list",
        "pill_pager"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "2.2m",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Sponsored",
          "value": "3.3m",
          "delta": "+6.8%",
          "positive": true
        }
      ],
      "series": [
        "Organic",
        "Sponsored"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "area-chart-02",
    "name": "Area Chart 2",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Follower metrics — Organic (306), Sponsored (433) · Unit: Count (#) · area, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Follower metrics",
      "subtext": "More power?",
      "traits": [
        "area",
        "badge",
        "callout",
        "summary_list",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "306",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Sponsored",
          "value": "433",
          "delta": "-8.9%",
          "positive": false
        }
      ],
      "series": [
        "Organic",
        "Sponsored"
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "area-chart-03",
    "name": "Area Chart 3",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Follower metrics — Organic (29 seats), Sponsored (40 seats) · Unit: Seats (#) · area, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Follower metrics",
      "subtext": "Try out our Ad performance program and gain better insights to",
      "traits": [
        "area",
        "badge",
        "footer_link",
        "callout",
        "summary_list",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "29 seats",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Sponsored",
          "value": "40 seats",
          "delta": "+11.0%",
          "positive": true
        }
      ],
      "series": [
        "Organic",
        "Sponsored"
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "area-chart-04",
    "name": "Area Chart 4",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "revenue_area_card",
    "description": "Active subscriptions (cumulative) — ARR Run Rate ($110K), Net Revenue ($139.0K) · Unit: USD ($) · area, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Active subscriptions (cumulative)",
      "traits": [
        "area",
        "badge",
        "callout",
        "muted_card",
        "action_button"
      ],
      "series": [
        "Users"
      ],
      "items": [
        {
          "label": "ARR Run Rate",
          "value": "$110K",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "Net Revenue",
          "value": "$139.0K",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Gross Profit",
          "value": "$168K",
          "delta": "+7.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "area-chart-05",
    "name": "Area Chart 5",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Area Chart 5 — Conversion Rate (33.5%), Net Retention (52.5%) · Unit: Percent (%) · area, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "traits": [
        "area",
        "badge",
        "footer_link",
        "muted_card"
      ],
      "series": [
        "Balance"
      ],
      "items": [
        {
          "label": "Conversion Rate",
          "value": "33.5%",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Net Retention",
          "value": "52.5%",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "Gross Margin",
          "value": "71.5%",
          "delta": "+10.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "area-chart-06",
    "name": "Area Chart 6",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Revenue — This year (186 ms), Last year (217 ms) · Unit: Latency (ms) · area, summary list",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Revenue",
      "subtext": "Current year vs. same period last year",
      "traits": [
        "area",
        "summary_list"
      ],
      "items": [
        {
          "label": "This year",
          "value": "186 ms",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Last year",
          "value": "217 ms",
          "delta": "+4.7%",
          "positive": true
        }
      ],
      "series": [
        "This year",
        "Last year"
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "area-chart-07",
    "name": "Area Chart 7",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Area Chart 7 — Daily Active Users (151.0K), Events Ingested (188.0K) · Unit: Volume (K/M) · area, prev stat",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "subtext": "Revenue by month",
      "traits": [
        "area",
        "prev_stat",
        "interactive_tooltip"
      ],
      "series": [
        "revenue"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "151.0K",
          "delta": "+3.6%",
          "positive": true
        },
        {
          "label": "Events Ingested",
          "value": "188.0K",
          "delta": "-5.4%",
          "positive": false
        },
        {
          "label": "Indexed Docs",
          "value": "225.0K",
          "delta": "+7.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "area-chart-08",
    "name": "Area Chart 8",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Sales alerts — New customer closed (€112.0K), Contract renewed (€135.0K) · Unit: EUR (€) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales alerts",
      "subtext": "Check recent activities of won and lost deals in your regions",
      "traits": [
        "tabs",
        "area",
        "badge",
        "muted_card"
      ],
      "items": [
        {
          "label": "New customer closed",
          "value": "€112.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Contract renewed",
          "value": "€135.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Diamond customer lost",
          "value": "€158.0K",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Strong competition activity",
          "value": "€181.0K",
          "delta": "+3.3%",
          "positive": true
        }
      ],
      "tabs": [
        "Europe",
        "Asia"
      ],
      "series": [
        "Sales"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "area-chart-09",
    "name": "Area Chart 9",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Revenue — Direct Online-Shops (2,519 req/s), Wholesale (2,938 req/s) · Unit: Rate (req/s) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Revenue",
      "traits": [
        "tabs",
        "area",
        "summary_list",
        "sort_triangles"
      ],
      "items": [
        {
          "label": "Direct Online-Shops",
          "value": "2,519 req/s",
          "delta": "Flagship",
          "positive": true
        },
        {
          "label": "Wholesale",
          "value": "2,938 req/s",
          "delta": "In-Store",
          "positive": false
        },
        {
          "label": "Offline Stores",
          "value": "3,357 req/s",
          "delta": "In-Store",
          "positive": true
        },
        {
          "label": "OLED Monitor 29\"",
          "value": "3,776 req/s",
          "delta": "Flagship",
          "positive": true
        }
      ],
      "tabs": [
        "By Channel",
        "By Product"
      ],
      "series": [
        "Revenue"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "area-chart-10",
    "name": "Area Chart 10",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring — Vector Index (494 GB), Object Bucket (565 GB) · Unit: Storage (GB) · area, summary list",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Monitoring",
      "traits": [
        "area",
        "summary_list"
      ],
      "series": [
        "Successful requests",
        "Errors"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "494 GB",
          "delta": "+3.0%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "565 GB",
          "delta": "+4.8%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "636 GB",
          "delta": "-6.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "area-chart-11",
    "name": "Area Chart 11",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring — API Gateway SLA (99.87%), Auth Cluster (99.11%) · Unit: Uptime SLA (%) · area, summary list",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Monitoring",
      "subtext": "Successful requests",
      "traits": [
        "area",
        "summary_list"
      ],
      "series": [
        "Successful requests",
        "Errors"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.87%",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.11%",
          "delta": "-7.8%",
          "positive": false
        },
        {
          "label": "Edge CDN",
          "value": "99.24%",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "area-chart-12",
    "name": "Area Chart 12",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring — 1w (86 pts), 2w (95 pts) · Unit: Score (/100) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Monitoring",
      "subtext": "Successful requests",
      "traits": [
        "tabs",
        "area",
        "summary_list"
      ],
      "items": [
        {
          "label": "1w",
          "value": "86 pts",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "2w",
          "value": "95 pts",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "4w",
          "value": "68 pts",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "All",
          "value": "77 pts",
          "delta": "-11.7%",
          "positive": false
        }
      ],
      "tabs": [
        "1w",
        "2w",
        "4w"
      ],
      "series": [
        "Successful requests",
        "Errors"
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "area-chart-13",
    "name": "Area Chart 13",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring — Successful requests (3.7x), Errors (4.4x) · Unit: Multiplier (x) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Monitoring",
      "traits": [
        "tabs",
        "area",
        "summary_list"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "3.7x",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Errors",
          "value": "4.4x",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Mean time to resolve",
          "value": "5.1x",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Mean time to detect",
          "value": "1.6x",
          "delta": "+1.2%",
          "positive": true
        }
      ],
      "tabs": [
        "API requests",
        "Successful requests",
        "Errors"
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "area-chart-14",
    "name": "Area Chart 14",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring — Successful requests (£201.0K), Errors (£230.0K) · Unit: GBP (£) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Monitoring",
      "traits": [
        "tabs",
        "area",
        "summary_list"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "£201.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Errors",
          "value": "£230.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Mean time to resolve",
          "value": "£19.0K",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Mean time to detect",
          "value": "£48.0K",
          "delta": "+3.3%",
          "positive": true
        }
      ],
      "tabs": [
        "API requests",
        "Successful requests",
        "Errors"
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "area-chart-15",
    "name": "Area Chart 15",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Actual costs vs. potential costs — Median MTTR (3.5m), Onboarding Time (4.6m) · Unit: Duration (m/h) · area, accent bar",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Actual costs vs. potential costs",
      "traits": [
        "area",
        "accent_bar",
        "summary_list",
        "multi_col"
      ],
      "series": [
        "Actual costs",
        "Potential costs"
      ],
      "items": [
        {
          "label": "Median MTTR",
          "value": "3.5m",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "Onboarding Time",
          "value": "4.6m",
          "delta": "-10.2%",
          "positive": false
        },
        {
          "label": "Avg Session",
          "value": "5.7m",
          "delta": "+2.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "area-chart-16",
    "name": "Area Chart 16",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Assets under management — Timeframe (1,468), Throughput (1,595) · Unit: Count (#) · area, interactive tooltip",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Assets under management",
      "traits": [
        "area",
        "interactive_tooltip",
        "action_button",
        "input"
      ],
      "items": [
        {
          "label": "Timeframe",
          "value": "1,468",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Throughput",
          "value": "1,595",
          "delta": "+13.1%",
          "positive": true
        }
      ],
      "series": [
        "AUM"
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "pricing-section-01",
    "name": "Pricing Section 1",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Unlock all features — Invite unlimited members (71 ms), Create unlimited workspaces (102 ms) · Unit: Latency (ms) · callout, summary list",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Unlock all features",
      "subtext": "Get the full potential of your data with our enhanced features that",
      "traits": [
        "callout",
        "summary_list",
        "multi_col",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Invite unlimited members",
          "value": "71 ms",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Create unlimited workspaces",
          "value": "102 ms",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "90 days of history",
          "value": "133 ms",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "24/7 priority support",
          "value": "164 ms",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "pricing-section-02",
    "name": "Pricing Section 2",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier — Daily Active Users (56.0K), Events Ingested (93.0K) · Unit: Volume (K/M) · badge, callout",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "traits": [
        "badge",
        "callout",
        "summary_list",
        "multi_col",
        "bulk_checkbox",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "56.0K",
          "delta": "+7.8%",
          "positive": true
        },
        {
          "label": "Events Ingested",
          "value": "93.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Indexed Docs",
          "value": "130.0K",
          "delta": "-1.8%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "pricing-section-03",
    "name": "Pricing Section 3",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Unlock all features — Billed annually (€57.0K), Billed monthly (€80.0K) · Unit: EUR (€) · radio, badge",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Unlock all features",
      "subtext": "Get the full potential of your data with our enhanced features that",
      "traits": [
        "radio",
        "badge",
        "summary_list",
        "multi_col",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Billed annually",
          "value": "€57.0K",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Billed monthly",
          "value": "€80.0K",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Invite unlimited members",
          "value": "€103.0K",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Create unlimited workspaces",
          "value": "€126.0K",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "pricing-section-04",
    "name": "Pricing Section 4",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier — Hobby (1,464 req/s), Growth (1,883 req/s) · Unit: Rate (req/s) · summary list, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "subtext": "Flexible workspace plan details",
      "traits": [
        "summary_list",
        "multi_col",
        "bulk_checkbox",
        "dark_accent",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Hobby",
          "value": "1,464 req/s",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Growth",
          "value": "1,883 req/s",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Enterprise",
          "value": "2,302 req/s",
          "delta": "-4.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "pricing-section-05",
    "name": "Pricing Section 5",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier — Monthly (279 GB), Annually (350 GB) · Unit: Storage (GB) · badge, summary list",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "subtext": "Flexible workspace plan details",
      "traits": [
        "badge",
        "summary_list",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Monthly",
          "value": "279 GB",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Annually",
          "value": "350 GB",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Free",
          "value": "421 GB",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Enterprise",
          "value": "492 GB",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "pricing-section-06",
    "name": "Pricing Section 6",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier — API Gateway SLA (99.52%), Auth Cluster (99.65%) · Unit: Uptime SLA (%) · summary list, multi col",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "subtext": "Flexible workspace plan details",
      "traits": [
        "summary_list",
        "multi_col",
        "bulk_checkbox",
        "action_button"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.52%",
          "delta": "+10.2%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.65%",
          "delta": "+2.4%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.78%",
          "delta": "-4.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "pricing-section-07",
    "name": "Pricing Section 7",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Our plans scale with you — Monthly (67 pts), Yearly (-20%) (76 pts) · Unit: Score (/100) · switch, summary list",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Our plans scale with you",
      "subtext": "Plans that empower you and your team to ship without friction. Our",
      "traits": [
        "switch",
        "summary_list",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Monthly",
          "value": "67 pts",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Yearly (-20%)",
          "value": "76 pts",
          "delta": "+6.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "pricing-section-08",
    "name": "Pricing Section 8",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Our plans scale with you — Monthly (5.4x), Yearly (-20%) (1.9x) · Unit: Multiplier (x) · switch, badge",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Our plans scale with you",
      "subtext": "Plans that empower you and your team to ship without friction. Our",
      "traits": [
        "switch",
        "badge",
        "summary_list",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Monthly",
          "value": "5.4x",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Yearly (-20%)",
          "value": "1.9x",
          "delta": "-8.9%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "onboarding-feed-01",
    "name": "Onboarding Feed 1",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Hello, Maxime — Sign in with your account (45.1%), Import data (64.1%) · Unit: Percent (%) · summary list, bulk checkbox",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Hello, Maxime",
      "subtext": "Let's set up your first data workspace",
      "traits": [
        "summary_list",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Sign in with your account",
          "delta": "done",
          "value": "45.1%"
        },
        {
          "label": "Import data",
          "delta": "in progress",
          "value": "64.1%"
        },
        {
          "label": "Create your first report",
          "delta": "open",
          "value": "83.1%"
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "onboarding-feed-02",
    "name": "Onboarding Feed 2",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Getting started — Set up your organization (94 ms), Connect to data source (125 ms) · Unit: Latency (ms) · bulk checkbox, dark accent",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Getting started",
      "subtext": "Follow the steps to set up your workspace. This allows you to create",
      "traits": [
        "bulk_checkbox",
        "dark_accent",
        "action_button"
      ],
      "items": [
        {
          "label": "Set up your organization",
          "delta": "complete",
          "value": "94 ms"
        },
        {
          "label": "Connect to data source",
          "delta": "open",
          "value": "125 ms"
        },
        {
          "label": "Create metrics",
          "delta": "open",
          "value": "156 ms"
        },
        {
          "label": "Create report",
          "delta": "open",
          "value": "187 ms"
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "onboarding-feed-03",
    "name": "Onboarding Feed 3",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_bar_quota",
    "description": "Getting started — Set up your organization (75.0K), Connect to data source (112.0K) · Unit: Volume (K/M) · progress bar, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Getting started",
      "subtext": "Follow the steps to set up your workspace. This allows you to create",
      "traits": [
        "progress_bar",
        "summary_list",
        "bulk_checkbox",
        "dark_accent",
        "muted_card"
      ],
      "items": [
        {
          "label": "Set up your organization",
          "delta": "complete",
          "value": "75.0K"
        },
        {
          "label": "Connect to data source",
          "delta": "open",
          "value": "112.0K"
        },
        {
          "label": "Create metrics",
          "delta": "open",
          "value": "149.0K"
        },
        {
          "label": "Create report",
          "delta": "open",
          "value": "186.0K"
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "onboarding-feed-04",
    "name": "Onboarding Feed 4",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Getting started — Sign up and create workspace (€68.0K), Connect to data source (€91.0K) · Unit: EUR (€) · accordion, badge",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Getting started",
      "subtext": "Follow the steps to set up your workspace",
      "traits": [
        "accordion",
        "badge",
        "bulk_checkbox",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Sign up and create workspace",
          "delta": "complete",
          "value": "€68.0K"
        },
        {
          "label": "Connect to data source",
          "delta": "current",
          "value": "€91.0K"
        },
        {
          "label": "Create metrics",
          "delta": "upcoming",
          "value": "€114.0K"
        },
        {
          "label": "Create report",
          "delta": "upcoming",
          "value": "€137.0K"
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "onboarding-feed-05",
    "name": "Onboarding Feed 5",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace history — Adam W. (1,675 req/s), Peter H. (2,094 req/s) · Unit: Rate (req/s) · summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace history",
      "traits": [
        "summary_list"
      ],
      "items": [
        {
          "label": "Adam W.",
          "value": "1,675 req/s",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Peter H.",
          "value": "2,094 req/s",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "George S.",
          "value": "2,513 req/s",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Admin Workspace",
          "value": "2,932 req/s",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "onboarding-feed-06",
    "name": "Onboarding Feed 6",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace setup — Created Workspace (322 GB), Connected database (393 GB) · Unit: Storage (GB) · summary list, dark accent",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace setup",
      "traits": [
        "summary_list",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Created Workspace",
          "delta": "done",
          "value": "322 GB"
        },
        {
          "label": "Connected database",
          "delta": "done",
          "value": "393 GB"
        },
        {
          "label": "Add payment method",
          "delta": "done",
          "value": "464 GB"
        },
        {
          "label": "Audit trails",
          "delta": "in progress",
          "value": "535 GB"
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "onboarding-feed-07",
    "name": "Onboarding Feed 7",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace setup — Created Workspace (99.59%), Connected database (99.72%) · Unit: Uptime SLA (%) · tabs, badge",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace setup",
      "traits": [
        "tabs",
        "badge",
        "summary_list",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Created Workspace",
          "delta": "done",
          "value": "99.59%"
        },
        {
          "label": "Connected database",
          "delta": "done",
          "value": "99.72%"
        },
        {
          "label": "Add payment method",
          "delta": "done",
          "value": "99.85%"
        },
        {
          "label": "Audit trails",
          "delta": "in progress",
          "value": "99.98%"
        }
      ],
      "tabs": [
        "Updates",
        "Details"
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "onboarding-feed-08",
    "name": "Onboarding Feed 8",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace setup — Created Workspace (78 pts), Connected database (87 pts) · Unit: Score (/100) · tabs, badge",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace setup",
      "subtext": "Mike Miller",
      "traits": [
        "tabs",
        "badge",
        "summary_list",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Created Workspace",
          "delta": "done",
          "value": "78 pts"
        },
        {
          "label": "Connected database",
          "delta": "done",
          "value": "87 pts"
        },
        {
          "label": "Add payment method",
          "delta": "done",
          "value": "96 pts"
        },
        {
          "label": "Audit trails",
          "delta": "in progress",
          "value": "69 pts"
        }
      ],
      "tabs": [
        "Updates",
        "Details"
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "onboarding-feed-09",
    "name": "Onboarding Feed 9",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_bar_quota",
    "description": "Deploy Pipeline — LTV / CAC Ratio (1.7x), Cache Speedup (2.4x) · Unit: Multiplier (x) · accordion, progress bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Deploy Pipeline",
      "subtext": "*]:h-1.5\" />",
      "traits": [
        "accordion",
        "progress_bar",
        "summary_list",
        "bulk_checkbox"
      ],
      "items": [
        {
          "label": "LTV / CAC Ratio",
          "value": "1.7x",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Cache Speedup",
          "value": "2.4x",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "ROAS Efficiency",
          "value": "3.1x",
          "delta": "+3.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "onboarding-feed-10",
    "name": "Onboarding Feed 10",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "How many employees does your company have? — 2 – 5 (£149.0K), 6 – 20 (£178.0K) · Unit: GBP (£) · select, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "How many employees does your company have?",
      "subtext": "This will help us customize the experience to you.",
      "traits": [
        "select",
        "radio",
        "action_button"
      ],
      "items": [
        {
          "label": "2 – 5",
          "value": "£149.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "6 – 20",
          "value": "£178.0K",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "21 – 100",
          "value": "£207.0K",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "101 – 500",
          "value": "£236.0K",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "onboarding-feed-11",
    "name": "Onboarding Feed 11",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Which products are you interested in? — User Analytics (9.2m), Event Tracking (1.8m) · Unit: Duration (m/h) · select, checkbox",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Which products are you interested in?",
      "subtext": "You can choose multiple. This will help us customize the experience.",
      "traits": [
        "select",
        "checkbox",
        "badge",
        "status_pill",
        "bulk_checkbox",
        "action_button"
      ],
      "items": [
        {
          "label": "User Analytics",
          "value": "9.2m",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Event Tracking",
          "value": "1.8m",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "A/B Testing",
          "value": "2.9m",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "User Journeys",
          "value": "4.0m",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "onboarding-feed-12",
    "name": "Onboarding Feed 12",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Select your preferred layout — Table (1,136), Grid (1,263) · Unit: Count (#) · select, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Select your preferred layout",
      "subtext": "This will help us customize the experience for you.",
      "traits": [
        "select",
        "radio",
        "table",
        "dark_accent",
        "action_button"
      ],
      "items": [
        {
          "label": "Table",
          "value": "1,136",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Grid",
          "value": "1,263",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "List",
          "value": "1,390",
          "delta": "+8.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "onboarding-feed-13",
    "name": "Onboarding Feed 13",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Welcome to Fragment, your single platform to get answers and make — Portals (51 seats), BuildingBlocks (14 seats) · Unit: Seats (#) · badge, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to Fragment, your single platform to get answers and make",
      "subtext": "To get the best experience, we recommend setting up at least one",
      "traits": [
        "badge",
        "summary_list",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Portals",
          "delta": "complete",
          "value": "51 seats"
        },
        {
          "label": "BuildingBlocks",
          "delta": "connecting",
          "value": "14 seats"
        },
        {
          "label": "InterLock",
          "delta": "open",
          "value": "25 seats"
        },
        {
          "label": "Chromatools",
          "delta": "open",
          "value": "36 seats"
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "onboarding-feed-14",
    "name": "Onboarding Feed 14",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Create a new contract — Fixed rate ($280K), Pay as you go ($309.0K) · Unit: USD ($) · switch, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Create a new contract",
      "subtext": "Create a contract for an individual contractor and start growing your",
      "traits": [
        "switch",
        "input",
        "radio",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "Fixed rate",
          "value": "$280K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Pay as you go",
          "value": "$309.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Milestone",
          "value": "$338K",
          "delta": "+12.4%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "onboarding-feed-15",
    "name": "Onboarding Feed 15",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Welcome to Fragment — Software engineer (35.6%), Executive (54.6%) · Unit: Percent (%) · select, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to Fragment",
      "subtext": "Your answers will help us tailor the onboarding just for you",
      "traits": [
        "select",
        "input",
        "radio",
        "action_button"
      ],
      "items": [
        {
          "label": "Software engineer",
          "value": "35.6%",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Executive",
          "value": "54.6%",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Project manager",
          "value": "73.6%",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Sales role",
          "value": "92.6%",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "onboarding-feed-16",
    "name": "Onboarding Feed 16",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Welcome to Fragment — Software engineer (176 ms), Executive (207 ms) · Unit: Latency (ms) · select, radio",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to Fragment",
      "subtext": "Your answers will help us tailor the onboarding just for you",
      "traits": [
        "select",
        "input",
        "radio",
        "action_button"
      ],
      "items": [
        {
          "label": "Software engineer",
          "value": "176 ms",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Executive",
          "value": "207 ms",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Project manager",
          "value": "238 ms",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "Sales role",
          "value": "269 ms",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "feature-section-01",
    "name": "Feature Section 1",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Architected for speed and reliability — Bandwith increase (71 ms), Better storage efficiency (102 ms) · Unit: Latency (ms) · badge, multi col",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Architected for speed and reliability",
      "subtext": "Database&rsquo; innovative architecture avoids the central bottlenecks",
      "traits": [
        "badge",
        "multi_col"
      ],
      "items": [
        {
          "label": "Bandwith increase",
          "value": "71 ms",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Better storage efficiency",
          "value": "102 ms",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Rows ingested / second",
          "value": "133 ms",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "feature-section-02",
    "name": "Feature Section 2",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Feature Section 2 — Use Database with your stack (56.0K), Try plug & play options (93.0K) · Unit: Volume (K/M) · multi col",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Use Database with your stack",
          "value": "56.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Try plug & play options",
          "value": "93.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Explore pre-built integrations",
          "value": "130.0K",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Security & privacy",
          "value": "167.0K",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "feature-section-03",
    "name": "Feature Section 3",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Feature Section 3 — 1. Prototype (€57.0K), 2. Present (€80.0K) · Unit: EUR (€) · multi col",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "1. Prototype",
          "value": "€57.0K",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "2. Present",
          "value": "€80.0K",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "3. Iterate",
          "value": "€103.0K",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "4. Deploy",
          "value": "€126.0K",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "feature-section-04",
    "name": "Feature Section 4",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "What&rsquo;s in for you — Work in Zurich (1,464 req/s), Competitive salary & equity (1,883 req/s) · Unit: Rate (req/s) · multi col, pill pager",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "What&rsquo;s in for you",
      "traits": [
        "multi_col",
        "pill_pager"
      ],
      "items": [
        {
          "label": "Work in Zurich",
          "value": "1,464 req/s",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Competitive salary & equity",
          "value": "1,883 req/s",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Health, dental, vision",
          "value": "2,302 req/s",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "Yearly off-sites",
          "value": "2,721 req/s",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "feature-section-05",
    "name": "Feature Section 5",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Insights made for everyone — Vector Index (279 GB), Object Bucket (350 GB) · Unit: Storage (GB) · category bar, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Insights made for everyone",
      "traits": [
        "category_bar",
        "area",
        "pill_pager"
      ],
      "series": [
        "SolarPanels",
        "Inverters"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "279 GB",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "350 GB",
          "delta": "+9.0%",
          "positive": true
        },
        {
          "label": "Audit Logs",
          "value": "421 GB",
          "delta": "+10.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "feature-section-06",
    "name": "Feature Section 6",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Revolutionize your customer service — API Gateway SLA (99.52%), Auth Cluster (99.65%) · Unit: Uptime SLA (%) · multi col, muted card",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Revolutionize your customer service",
      "subtext": "Harness the power of AI to provide 24/7 support, reduce response",
      "traits": [
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "API Gateway SLA",
          "value": "99.52%",
          "delta": "+10.2%",
          "positive": true
        },
        {
          "label": "Auth Cluster",
          "value": "99.65%",
          "delta": "+2.4%",
          "positive": true
        },
        {
          "label": "Edge CDN",
          "value": "99.78%",
          "delta": "-4.2%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "feature-section-07",
    "name": "Feature Section 7",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "The global — Global Clusters (67 pts), Serverless Triggers (76 pts) · Unit: Score (/100) · multi col, dark accent",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "The global",
      "traits": [
        "multi_col",
        "dark_accent"
      ],
      "items": [
        {
          "label": "Global Clusters",
          "value": "67 pts",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Serverless Triggers",
          "value": "76 pts",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Monitoring & Alerts",
          "value": "85 pts",
          "delta": "-10.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "feature-section-08",
    "name": "Feature Section 8",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Feature Section 8 — LTV / CAC Ratio (5.4x), Cache Speedup (1.9x) · Unit: Multiplier (x) · badge, multi col",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "multi_col",
        "dark_accent",
        "muted_card"
      ],
      "items": [
        {
          "label": "LTV / CAC Ratio",
          "value": "5.4x",
          "delta": "-6.6%",
          "positive": false
        },
        {
          "label": "Cache Speedup",
          "value": "1.9x",
          "delta": "+8.4%",
          "positive": true
        },
        {
          "label": "ROAS Efficiency",
          "value": "2.6x",
          "delta": "+10.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "feature-section-09",
    "name": "Feature Section 9",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Scale Beyond — UK Enterprise (£136.0K), London Pipeline (£165.0K) · Unit: GBP (£) · muted card",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Scale Beyond",
      "subtext": "Modern distributed database with automatic sharding, real-time",
      "traits": [
        "muted_card"
      ],
      "items": [
        {
          "label": "UK Enterprise",
          "value": "£136.0K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "London Pipeline",
          "value": "£165.0K",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Fintech GMV",
          "value": "£194.0K",
          "delta": "+3.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "feature-section-10",
    "name": "Feature Section 10",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Database Performance Metrics — Users Database (8.5m), Products Database (9.6m) · Unit: Duration (m/h) · table, accent bar",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Database Performance Metrics",
      "traits": [
        "table",
        "accent_bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Users Database",
          "value": "8.5m",
          "positive": true,
          "delta": "+9.6%"
        },
        {
          "label": "Products Database",
          "value": "9.6m",
          "positive": true,
          "delta": "+13.1%"
        },
        {
          "label": "Orders Database",
          "value": "2.2m",
          "positive": false,
          "delta": "-4.0%"
        }
      ],
      "columns": [
        "Database",
        "Rows",
        "Capacity",
        "Storage",
        "Throughput"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "feature-section-11",
    "name": "Feature Section 11",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Monitoring & Control for Precision Agriculture — Active Workspaces (1,053), Open Tickets (1,180) · Unit: Count (#) · pill pager, icon filled",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Monitoring & Control for Precision Agriculture",
      "traits": [
        "pill_pager",
        "icon_filled"
      ],
      "items": [
        {
          "label": "Active Workspaces",
          "value": "1,053",
          "delta": "+6.0%",
          "positive": true
        },
        {
          "label": "Open Tickets",
          "value": "1,180",
          "delta": "-7.8%",
          "positive": false
        },
        {
          "label": "Merged PRs",
          "value": "1,307",
          "delta": "+9.6%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "feature-section-12",
    "name": "Feature Section 12",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Feature Section 12 — Performance Monitoring (44 seats), Resource Management (55 seats) · Unit: Seats (#) · brand cards",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "subtext": ", (_, i) => {",
      "traits": [
        "brand_cards"
      ],
      "items": [
        {
          "label": "Performance Monitoring",
          "value": "44 seats",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Resource Management",
          "value": "55 seats",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Data Analytics",
          "value": "18 seats",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "System Integration",
          "value": "29 seats",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "chart-composition-01",
    "name": "Chart Composition 1",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "compact_billing_table",
    "description": "Portfolio performance — ETF Shares Vital ($21,349.36), Vitainvest Core ($25,943.43) · Unit: USD ($) · line, table",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Portfolio performance",
      "traits": [
        "line",
        "table",
        "accent_bar"
      ],
      "items": [
        {
          "label": "ETF Shares Vital",
          "value": "$21,349.36",
          "positive": true,
          "delta": "+3.3%"
        },
        {
          "label": "Vitainvest Core",
          "value": "$25,943.43",
          "positive": true,
          "delta": "+6.8%"
        },
        {
          "label": "iShares Tech Growth",
          "value": "$9,443.46",
          "positive": false,
          "delta": "-10.3%"
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ],
      "columns": [
        "Name",
        "Value",
        "Invested",
        "Cashflow",
        "Gain"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "chart-composition-02",
    "name": "Chart Composition 2",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "category_bar",
    "description": "December 27, 2023 – January 3, 2024 — Open PRs (1,042 req/s), Merged PRs (1,461 req/s) · Unit: Rate (req/s) · select, category bar",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "December 27, 2023 – January 3, 2024",
      "traits": [
        "select",
        "category_bar",
        "bar",
        "multi_col",
        "bulk_checkbox",
        "muted_card",
        "horizontal_bars"
      ],
      "items": [
        {
          "label": "Open PRs",
          "value": "1,042 req/s",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Merged PRs",
          "value": "1,461 req/s",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Open Issues",
          "value": "1,880 req/s",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Closed Issues",
          "value": "2,299 req/s",
          "delta": "+3.3%",
          "positive": true
        }
      ],
      "series": [
        "contributions"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "chart-composition-03",
    "name": "Chart Composition 3",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Capital — Vector Index (193 GB), Object Bucket (264 GB) · Unit: Storage (GB) · tabs, category bar",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Capital",
      "subtext": "Analyze and manage your venture debt and balance.",
      "traits": [
        "tabs",
        "category_bar",
        "table",
        "footer_link",
        "summary_list",
        "multi_col",
        "muted_card"
      ],
      "tabs": [
        "Venture Debt",
        "Capital Guide"
      ],
      "columns": [
        "Date",
        "Description",
        "Account",
        "Amount"
      ],
      "items": [
        {
          "label": "Vector Index",
          "value": "193 GB",
          "delta": "+10.8%",
          "positive": true
        },
        {
          "label": "Object Bucket",
          "value": "264 GB",
          "delta": "-3.0%",
          "positive": false
        },
        {
          "label": "Audit Logs",
          "value": "335 GB",
          "delta": "+4.8%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "chart-composition-04",
    "name": "Chart Composition 4",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Web analytics — Unique visitors (99.38%), Page views (99.51%) · Unit: Uptime SLA (%) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Web analytics",
      "subtext": "Analyze and understand your web traffic.",
      "traits": [
        "tabs",
        "area",
        "muted_card"
      ],
      "items": [
        {
          "label": "Unique visitors",
          "value": "99.38%",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Page views",
          "value": "99.51%",
          "delta": "+13.1%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "chart-composition-05",
    "name": "Chart Composition 5",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Web analytics — Unique visitors (81 pts), Page views (90 pts) · Unit: Score (/100) · tabs, select",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Web analytics",
      "subtext": "Analyze and understand your web traffic.",
      "traits": [
        "tabs",
        "select",
        "area",
        "muted_card"
      ],
      "items": [
        {
          "label": "Unique visitors",
          "value": "81 pts",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Page views",
          "value": "90 pts",
          "delta": "-2.6%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "chart-composition-06",
    "name": "Chart Composition 6",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "ranked_bar_list",
    "description": "Web analytics — /components (4.4x), /docs/getting-started/installation (5.1x) · Unit: Multiplier (x) · tabs, bar list",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Web analytics",
      "subtext": "Analyze and understand your web traffic.",
      "traits": [
        "tabs",
        "bar_list",
        "area",
        "multi_col",
        "muted_card"
      ],
      "items": [
        {
          "label": "/components",
          "value": "4.4x",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "5.1x",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "/docs/visualizations/area-chart",
          "value": "1.6x",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "/docs/visualizations/bar-chart",
          "value": "2.3x",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "multiplier_x",
      "label": "Multiplier (x)",
      "valueFormat": "number",
      "unit": "x",
      "sampleDisplay": "3.4x"
    }
  },
  {
    "id": "chart-composition-07",
    "name": "Chart Composition 7",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "ranked_bar_list",
    "description": "Web analytics — /components (£110.0K), /docs/getting-started/installation (£139.0K) · Unit: GBP (£) · tabs, bar list",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Web analytics",
      "subtext": "Analyze and understand your web traffic.",
      "traits": [
        "tabs",
        "input",
        "bar_list",
        "area",
        "status_pill",
        "multi_col",
        "dialog_trigger",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "/components",
          "value": "£110.0K",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "£139.0K",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "/docs/visualizations/area-chart",
          "value": "£168.0K",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "/docs/visualizations/bar-chart",
          "value": "£197.0K",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "currency_gbp",
      "label": "GBP (£)",
      "valueFormat": "currency",
      "unit": "GBP",
      "sampleDisplay": "£64.5K"
    }
  },
  {
    "id": "chart-composition-08",
    "name": "Chart Composition 8",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Enterprise — Actual (7.1m), Forecasted (8.2m) · Unit: Duration (m/h) · bar, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Enterprise",
      "subtext": "User ID",
      "traits": [
        "bar",
        "badge",
        "stacked"
      ],
      "items": [
        {
          "label": "Actual",
          "value": "7.1m",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Forecasted",
          "value": "8.2m",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Last invoice",
          "value": "9.3m",
          "delta": "+12.4%",
          "positive": true
        }
      ],
      "series": [
        "GPU cluster",
        "Workspace usage"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "chart-composition-09",
    "name": "Chart Composition 9",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Enterprise — Actual (887), Forecasted (1,014) · Unit: Count (#) · bar, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Enterprise",
      "subtext": "User ID",
      "traits": [
        "bar",
        "badge",
        "muted_card",
        "action_button",
        "stacked"
      ],
      "items": [
        {
          "label": "Actual",
          "value": "887",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Forecasted",
          "value": "1,014",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Last invoice",
          "value": "1,141",
          "delta": "+1.9%",
          "positive": true
        }
      ],
      "series": [
        "GPU cluster",
        "Workspace usage"
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "chart-composition-10",
    "name": "Chart Composition 10",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Selected period — Actual (30 seats), Forecasted (41 seats) · Unit: Seats (#) · bar, badge",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Selected period",
      "traits": [
        "bar",
        "badge",
        "sort_chevrons",
        "muted_card",
        "action_button",
        "stacked"
      ],
      "items": [
        {
          "label": "Actual",
          "value": "30 seats",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Forecasted",
          "value": "41 seats",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Last invoice",
          "value": "52 seats",
          "delta": "-4.0%",
          "positive": false
        }
      ],
      "series": [
        "GPU cluster",
        "Workspace usage"
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "chart-composition-11",
    "name": "Chart Composition 11",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "tremor.so — Currently up for ($229K), Last checked at ($258.0K) · Unit: USD ($) · select, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "tremor.so",
      "traits": [
        "select",
        "area",
        "multi_col",
        "select_native",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Currently up for",
          "value": "$229K",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Last checked at",
          "value": "$258.0K",
          "delta": "-2.6%",
          "positive": false
        },
        {
          "label": "Incidents",
          "value": "$287K",
          "delta": "+6.1%",
          "positive": true
        }
      ],
      "series": [
        "Name lookup",
        "Connection",
        "TLS handshake",
        "Data transfer"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "chart-composition-12",
    "name": "Chart Composition 12",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Overview — Avg. response time (60.3%), Total incident length (79.3%) · Unit: Percent (%) · select, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Overview",
      "subtext": "Get insights into your incidents",
      "traits": [
        "select",
        "area",
        "multi_col",
        "select_native",
        "muted_card"
      ],
      "items": [
        {
          "label": "Avg. response time",
          "value": "60.3%",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Total incident length",
          "value": "79.3%",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "MTTA",
          "value": "34.3%",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "MTTR",
          "value": "53.3%",
          "delta": "-11.7%",
          "positive": false
        }
      ],
      "series": [
        "Avg. response time",
        "Total incident length",
        "MTTR",
        "MTTA"
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "chart-composition-13",
    "name": "Chart Composition 13",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Reporting — Avg. response time (107 ms), Total incident length (138 ms) · Unit: Latency (ms) · tabs, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Reporting",
      "subtext": "Get insights with our advanced AI-powered analytics.",
      "traits": [
        "tabs",
        "area",
        "multi_col"
      ],
      "items": [
        {
          "label": "Avg. response time",
          "value": "107 ms",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Total incident length",
          "value": "138 ms",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "MTTA",
          "value": "169 ms",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "MTTR",
          "value": "200 ms",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "chart-composition-14",
    "name": "Chart Composition 14",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Reporting — Daily Active Users (284.0K), Events Ingested (31.0K) · Unit: Volume (K/M) · category bar, area",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Reporting",
      "subtext": "Get insights with our advanced AI-powered analytics.",
      "traits": [
        "category_bar",
        "area",
        "summary_list",
        "multi_col",
        "action_menu",
        "muted_card",
        "action_button"
      ],
      "series": [
        "Name lookup",
        "Connection"
      ],
      "items": [
        {
          "label": "Daily Active Users",
          "value": "284.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Events Ingested",
          "value": "31.0K",
          "delta": "+7.2%",
          "positive": true
        },
        {
          "label": "Indexed Docs",
          "value": "68.0K",
          "delta": "-9.0%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "chart-composition-15",
    "name": "Chart Composition 15",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Cloud monitoring — Overall costs (€189.0K), Active workspaces (€212.0K) · Unit: EUR (€) · spark, table",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Cloud monitoring",
      "subtext": "All your metrics in one overview.",
      "traits": [
        "spark",
        "table",
        "footer_link",
        "multi_col",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Overall costs",
          "value": "€189.0K",
          "delta": "+1.23%",
          "positive": false
        },
        {
          "label": "Active workspaces",
          "value": "€212.0K",
          "delta": "+4.09%",
          "positive": true
        },
        {
          "label": "Active users",
          "value": "€235.0K",
          "delta": "-4.21%",
          "positive": false
        },
        {
          "label": "Uptime",
          "value": "€258.0K",
          "delta": "+1.21%",
          "positive": true
        }
      ],
      "columns": [
        "Time period",
        "Overall costs",
        "Active workspaces",
        "Active users",
        "Uptime"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "line-chart-01",
    "name": "Line Chart 1",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Units sold by channel — Organic (2.2m), Sponsored (3.3m) · Unit: Duration (m/h) · line, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Units sold by channel",
      "traits": [
        "line",
        "summary_list",
        "pill_pager"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "2.2m",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Sponsored",
          "value": "3.3m",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Affiliate",
          "value": "4.4m",
          "delta": "-10.3%",
          "positive": false
        }
      ],
      "series": [
        "Organic",
        "Sponsored",
        "Affiliate"
      ]
    },
    "unitSpec": {
      "kind": "duration_time",
      "label": "Duration (m/h)",
      "valueFormat": "duration",
      "sampleDisplay": "4.2m"
    }
  },
  {
    "id": "line-chart-02",
    "name": "Line Chart 2",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Amazon, Inc. (AMZN) — Open (306), High (433) · Unit: Count (#) · line, summary list",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Amazon, Inc. (AMZN)",
      "traits": [
        "line",
        "summary_list"
      ],
      "items": [
        {
          "label": "Open",
          "value": "306",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "High",
          "value": "433",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Volume",
          "value": "560",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Low",
          "value": "687",
          "delta": "+3.3%",
          "positive": true
        }
      ],
      "series": [
        "price"
      ]
    },
    "unitSpec": {
      "kind": "integer_count",
      "label": "Count (#)",
      "valueFormat": "integer",
      "unit": "items",
      "sampleDisplay": "1,248"
    }
  },
  {
    "id": "line-chart-03",
    "name": "Line Chart 3",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Revenue — Munich (29 seats), Zurich (40 seats) · Unit: Seats (#) · line",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Revenue",
      "traits": [
        "line"
      ],
      "items": [
        {
          "label": "Munich",
          "value": "29 seats",
          "delta": "Flagship",
          "positive": true
        },
        {
          "label": "Zurich",
          "value": "40 seats",
          "delta": "In-Store",
          "positive": false
        },
        {
          "label": "Vienna",
          "value": "51 seats",
          "delta": "In-Store",
          "positive": true
        }
      ],
      "series": [
        "Munich",
        "Zurich",
        "Vienna"
      ]
    },
    "unitSpec": {
      "kind": "seats_quota",
      "label": "Seats (#)",
      "valueFormat": "integer",
      "unit": "seats",
      "sampleDisplay": "18 seats"
    }
  },
  {
    "id": "line-chart-04",
    "name": "Line Chart 4",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Line Chart 4 — Timeframe ($110K), Throughput ($139.0K) · Unit: USD ($) · line, interactive tooltip",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "traits": [
        "line",
        "interactive_tooltip",
        "action_button",
        "input"
      ],
      "items": [
        {
          "label": "Timeframe",
          "value": "$110K",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Throughput",
          "value": "$139.0K",
          "delta": "+13.1%",
          "positive": true
        }
      ],
      "series": [
        "lastMonth",
        "currentMonth"
      ]
    },
    "unitSpec": {
      "kind": "currency_usd",
      "label": "USD ($)",
      "valueFormat": "currency",
      "unit": "USD",
      "sampleDisplay": "$128.4K"
    }
  },
  {
    "id": "line-chart-05",
    "name": "Line Chart 5",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Line Chart 5 — Timeframe (33.5%), Throughput (52.5%) · Unit: Percent (%) · line, interactive tooltip",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "traits": [
        "line",
        "interactive_tooltip",
        "action_button",
        "input"
      ],
      "items": [
        {
          "label": "Timeframe",
          "value": "33.5%",
          "delta": "+11.7%",
          "positive": true
        },
        {
          "label": "Throughput",
          "value": "52.5%",
          "delta": "-2.6%",
          "positive": false
        }
      ],
      "series": [
        "lastMonth",
        "currentMonth"
      ]
    },
    "unitSpec": {
      "kind": "percent",
      "label": "Percent (%)",
      "valueFormat": "percent",
      "sampleDisplay": "78.4%"
    }
  },
  {
    "id": "line-chart-06",
    "name": "Line Chart 6",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Portfolio performance — Portfolio value (186 ms), Invested (217 ms) · Unit: Latency (ms) · tabs, line",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Portfolio performance",
      "traits": [
        "tabs",
        "line",
        "summary_list"
      ],
      "items": [
        {
          "label": "Portfolio value",
          "value": "186 ms",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Invested",
          "value": "217 ms",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "Cashflow",
          "value": "248 ms",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "Price gain",
          "value": "279 ms",
          "positive": false,
          "delta": "-11.7%"
        }
      ],
      "tabs": [
        "Last 7d",
        "Last 30d",
        "Max."
      ],
      "series": [
        "Portfolio",
        "Market Index"
      ]
    },
    "unitSpec": {
      "kind": "duration_ms",
      "label": "Latency (ms)",
      "valueFormat": "duration",
      "unit": "ms",
      "sampleDisplay": "142 ms"
    }
  },
  {
    "id": "line-chart-07",
    "name": "Line Chart 7",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "ETF performance comparison — ETF Shares Vital (151.0K), Vitainvest Core (188.0K) · Unit: Volume (K/M) · line, accent bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "ETF performance comparison",
      "traits": [
        "line",
        "accent_bar",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "ETF Shares Vital",
          "value": "151.0K",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Vitainvest Core",
          "value": "188.0K",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "iShares Tech Growth",
          "value": "225.0K",
          "delta": "-10.3%",
          "positive": false
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ]
    },
    "unitSpec": {
      "kind": "compact_count",
      "label": "Volume (K/M)",
      "valueFormat": "compact",
      "sampleDisplay": "184.2K"
    }
  },
  {
    "id": "line-chart-08",
    "name": "Line Chart 8",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "ETF performance comparison — ETF Shares Vital (€112.0K), Vitainvest Core (€135.0K) · Unit: EUR (€) · line, accent bar",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "ETF performance comparison",
      "traits": [
        "line",
        "accent_bar",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "ETF Shares Vital",
          "value": "€112.0K",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Vitainvest Core",
          "value": "€135.0K",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "iShares Tech Growth",
          "value": "€158.0K",
          "delta": "+12.4%",
          "positive": true
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ]
    },
    "unitSpec": {
      "kind": "currency_eur",
      "label": "EUR (€)",
      "valueFormat": "currency",
      "unit": "EUR",
      "sampleDisplay": "€84.2K"
    }
  },
  {
    "id": "line-chart-09",
    "name": "Line Chart 9",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "ETF performance comparison — Compare asset (2,519 req/s) · Unit: Rate (req/s) · line, badge",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "ETF performance comparison",
      "subtext": "Filterbar",
      "traits": [
        "line",
        "badge",
        "date_picker",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Compare asset",
          "value": "2,519 req/s",
          "delta": "-7.5%",
          "positive": false
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ]
    },
    "unitSpec": {
      "kind": "throughput_rps",
      "label": "Rate (req/s)",
      "valueFormat": "integer",
      "unit": "req/s",
      "sampleDisplay": "3,840 req/s"
    }
  },
  {
    "id": "line-chart-10",
    "name": "Line Chart 10",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Growth — MRR (494 GB), Active subscribers (565 GB) · Unit: Storage (GB) · select, line",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Growth",
      "traits": [
        "select",
        "line",
        "multi_col",
        "action_button"
      ],
      "items": [
        {
          "label": "MRR",
          "value": "494 GB",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Active subscribers",
          "value": "565 GB",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Net volume",
          "value": "636 GB",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "Churned revenue",
          "value": "707 GB",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "storage_gb",
      "label": "Storage (GB)",
      "valueFormat": "compact",
      "unit": "GB",
      "sampleDisplay": "428 GB"
    }
  },
  {
    "id": "line-chart-11",
    "name": "Line Chart 11",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Growth — MRR (99.87%), Active subscribers (99.11%) · Unit: Uptime SLA (%) · line, badge",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Growth",
      "traits": [
        "line",
        "badge",
        "multi_col"
      ],
      "items": [
        {
          "label": "MRR",
          "value": "99.87%",
          "delta": "+12.1%",
          "positive": true
        },
        {
          "label": "Active subscribers",
          "value": "99.11%",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "Net volume",
          "value": "99.24%",
          "delta": "+2.9%",
          "positive": true
        },
        {
          "label": "Churned revenue",
          "value": "99.37%",
          "delta": "+5.3%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "sla_uptime",
      "label": "Uptime SLA (%)",
      "valueFormat": "percent",
      "unit": "sla",
      "sampleDisplay": "99.98%"
    }
  },
  {
    "id": "line-chart-12",
    "name": "Line Chart 12",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Request Overview — Timeframe (86 pts), Throughput (95 pts) · Unit: Score (/100) · line, interactive tooltip",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Request Overview",
      "traits": [
        "line",
        "interactive_tooltip",
        "action_button",
        "input"
      ],
      "items": [
        {
          "label": "Timeframe",
          "value": "86 pts",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Throughput",
          "value": "95 pts",
          "delta": "+4.7%",
          "positive": true
        }
      ],
      "series": [
        "Station Requests",
        "Tile Requests",
        "Isoline Requests"
      ]
    },
    "unitSpec": {
      "kind": "score_pts",
      "label": "Score (/100)",
      "valueFormat": "integer",
      "unit": "pts",
      "sampleDisplay": "86 pts"
    }
  },
  {
    "id": "dialog-01",
    "name": "Dialog 1",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Transfer ownership — Confirm password (Step 1), Transfer ownership (Step 2) · Unit: Workflow / UI · sort chevrons, dialog trigger",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Transfer ownership",
      "subtext": "Are you sure you want to transfer the ownership of this workspace to",
      "traits": [
        "input",
        "sort_chevrons",
        "dialog_trigger",
        "dark_accent",
        "action_button"
      ],
      "items": [
        {
          "label": "Confirm password",
          "value": "Step 1",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Transfer ownership",
          "value": "Step 2",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Open Dialog",
          "value": "Step 3",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Password",
          "value": "Step 4",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-02",
    "name": "Dialog 2",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Delete workspace — Confirm password (Step 1), Delete workspace permanently (Step 2) · Unit: Workflow / UI · sort chevrons, dialog trigger",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Delete workspace",
      "subtext": "All workspace data will be permanently deleted. There is no coming",
      "traits": [
        "input",
        "sort_chevrons",
        "dialog_trigger",
        "dark_accent",
        "action_button"
      ],
      "items": [
        {
          "label": "Confirm password",
          "value": "Step 1",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Delete workspace permanently",
          "value": "Step 2",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Open Dialog",
          "value": "Step 3",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "Password",
          "value": "Step 4",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-03",
    "name": "Dialog 3",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Deactivate two-step authentication — Email (Step 1), Confirm password (Step 2) · Unit: Workflow / UI · sort chevrons, dialog trigger",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Deactivate two-step authentication",
      "subtext": "Enter your password to deactivate the two-step authentication login.",
      "traits": [
        "input",
        "sort_chevrons",
        "dialog_trigger",
        "action_button"
      ],
      "items": [
        {
          "label": "Email",
          "value": "Step 1",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Confirm password",
          "value": "Step 2",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Deactivate",
          "value": "Step 3",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Open Dialog",
          "value": "Step 4",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-04",
    "name": "Dialog 4",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Create workspace — Create Workspace (Step 1), Set workspace to private (Step 2) · Unit: Workflow / UI · switch, sort chevrons",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create workspace",
      "subtext": "Workspaces are shared environments where teams can connect to data",
      "traits": [
        "switch",
        "input",
        "sort_chevrons",
        "dialog_trigger",
        "muted_card",
        "action_button"
      ],
      "items": [
        {
          "label": "Create Workspace",
          "value": "Step 1",
          "delta": "+9.6%",
          "positive": true
        },
        {
          "label": "Set workspace to private",
          "value": "Step 2",
          "delta": "+13.1%",
          "positive": true
        },
        {
          "label": "Open Dialog",
          "value": "Step 3",
          "delta": "-4.0%",
          "positive": false
        },
        {
          "label": "My workspace",
          "value": "Step 4",
          "delta": "+7.5%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-05",
    "name": "Dialog 5",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Invite members — Max Miller (Step 1), Lena Wave (Step 2) · Unit: Workflow / UI · badge, sort chevrons",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Invite members",
      "subtext": "Add new team members to your workspace. Please consider your",
      "traits": [
        "input",
        "badge",
        "sort_chevrons",
        "dialog_trigger",
        "action_button"
      ],
      "items": [
        {
          "label": "Max Miller",
          "delta": "member",
          "value": "Step 1"
        },
        {
          "label": "Lena Wave",
          "delta": "member",
          "value": "Step 2"
        },
        {
          "label": "Emma Ross",
          "delta": "member",
          "value": "Step 3"
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-06",
    "name": "Dialog 6",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Add application — Connect (Step 1), Choose a connection (Step 2) · Unit: Workflow / UI · select, sort chevrons",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Add application",
      "traits": [
        "select",
        "sort_chevrons",
        "dialog_trigger",
        "action_button"
      ],
      "items": [
        {
          "label": "Connect",
          "value": "Step 1",
          "delta": "-1.2%",
          "positive": false
        },
        {
          "label": "Choose a connection",
          "value": "Step 2",
          "delta": "+4.7%",
          "positive": true
        },
        {
          "label": "postgres_live",
          "value": "Step 3",
          "delta": "+8.2%",
          "positive": true
        },
        {
          "label": "postgres_test",
          "value": "Step 4",
          "delta": "-11.7%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-07",
    "name": "Dialog 7",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Create saved query — Name (Step 1), Description (Step 2) · Unit: Workflow / UI · textarea, sort chevrons",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create saved query",
      "subtext": "Create a new saved query to easily access and reuse your frequently",
      "traits": [
        "input",
        "textarea",
        "sort_chevrons",
        "dialog_trigger",
        "action_button"
      ],
      "items": [
        {
          "label": "Name",
          "value": "Step 1",
          "delta": "+3.3%",
          "positive": true
        },
        {
          "label": "Description",
          "value": "Step 2",
          "delta": "+6.8%",
          "positive": true
        },
        {
          "label": "Create",
          "value": "Step 3",
          "delta": "-10.3%",
          "positive": false
        },
        {
          "label": "Open Dialog",
          "value": "Step 4",
          "delta": "+1.2%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-08",
    "name": "Dialog 8",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Plan Your Dream Vacation — Inspiration Photo (Step 1), Start Planning (Step 2) · Unit: Workflow / UI · sort chevrons, dialog trigger",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan Your Dream Vacation",
      "subtext": "Start your journey by creating a new travel plan. Enter your",
      "traits": [
        "input",
        "sort_chevrons",
        "dialog_trigger",
        "action_button"
      ],
      "items": [
        {
          "label": "Inspiration Photo",
          "value": "Step 1",
          "delta": "+5.4%",
          "positive": true
        },
        {
          "label": "Start Planning",
          "value": "Step 2",
          "delta": "-8.9%",
          "positive": false
        },
        {
          "label": "Open Dialog",
          "value": "Step 3",
          "delta": "+12.4%",
          "positive": true
        },
        {
          "label": "e.g., Paris, France",
          "value": "Step 4",
          "delta": "+3.3%",
          "positive": true
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  },
  {
    "id": "dialog-09",
    "name": "Dialog 9",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Ticket Information — First Notice of Loss (Step 1), Policy Service (Step 2) · Unit: Workflow / UI · select, textarea",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Ticket Information",
      "traits": [
        "select",
        "input",
        "textarea",
        "radio",
        "drawer",
        "callout",
        "multi_col",
        "numbered_pages",
        "dialog_trigger",
        "action_button"
      ],
      "items": [
        {
          "label": "First Notice of Loss",
          "value": "Step 1",
          "delta": "-7.5%",
          "positive": false
        },
        {
          "label": "Policy Service",
          "value": "Step 2",
          "delta": "+11.0%",
          "positive": true
        },
        {
          "label": "Claims Status",
          "value": "Step 3",
          "delta": "+1.9%",
          "positive": true
        },
        {
          "label": "Emergency",
          "value": "Step 4",
          "delta": "-5.4%",
          "positive": false
        }
      ]
    },
    "unitSpec": {
      "kind": "status_label",
      "label": "Workflow / UI",
      "valueFormat": "integer",
      "sampleDisplay": "Interactive"
    }
  }
];

export const OFFICIAL_TREMOR_BLOCK_ID_SET = new Set(OFFICIAL_TREMOR_BLOCKS.map((b) => b.id));

const OFFICIAL_BY_ID = new Map(OFFICIAL_TREMOR_BLOCKS.map((b) => [b.id, b]));

export function getOfficialTremorBlock(id: string | undefined): OfficialTremorBlockMeta | undefined {
  return id ? OFFICIAL_BY_ID.get(id) : undefined;
}

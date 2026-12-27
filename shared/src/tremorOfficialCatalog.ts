// Auto-generated from official MIT-licensed tremorlabs/tremor-blocks repository
// Copyright (c) 2025 Tremor Labs, Inc. (MIT License — see /tremor-blocks/LICENSE.md)
import type { TremorCatalogCategory } from './tremorCatalog.js';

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
    "description": "Filterbar 1 (Free workspace, Pro workspace, Enterprise workspace) — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select"
      ],
      "items": [
        {
          "label": "Free workspace",
          "value": "free-workspace"
        },
        {
          "label": "Pro workspace",
          "value": "pro-workspace"
        },
        {
          "label": "Enterprise workspace"
        }
      ]
    }
  },
  {
    "id": "filterbar-02",
    "name": "Filterbar 2",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 2 (Emma Callister, John Mayer, Lena Stone) — toggle switch, filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "switch",
        "select"
      ],
      "items": [
        {
          "label": "Emma Callister",
          "value": "emma-callister"
        },
        {
          "label": "John Mayer",
          "value": "john-mayer"
        },
        {
          "label": "Lena Stone",
          "value": "lena-stone"
        }
      ]
    }
  },
  {
    "id": "filterbar-03",
    "name": "Filterbar 3",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 3 (Line chart, Bar chart, Donut chart) — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select"
      ],
      "items": [
        {
          "label": "Line chart",
          "value": "line-chart"
        },
        {
          "label": "Bar chart",
          "value": "bar-chart"
        },
        {
          "label": "Donut chart",
          "value": "donut-chart"
        },
        {
          "label": "Scatter chart",
          "value": "scatter-chart"
        }
      ]
    }
  },
  {
    "id": "filterbar-04",
    "name": "Filterbar 4",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 4 (Today)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [],
      "items": [
        {
          "label": "Today"
        }
      ]
    }
  },
  {
    "id": "filterbar-05",
    "name": "Filterbar 5",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 5 (Week to Date, Month to Date, Year to Date) — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select"
      ],
      "items": [
        {
          "label": "Week to Date",
          "value": "week-to-date"
        },
        {
          "label": "Month to Date",
          "value": "month-to-date"
        },
        {
          "label": "Year to Date",
          "value": "year-to-date"
        }
      ]
    }
  },
  {
    "id": "filterbar-06",
    "name": "Filterbar 6",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 6 (test_workspace_us_west_01, live_workspace_frankfurt_02, live_workspace_zurich_01)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [],
      "items": [
        {
          "label": "test_workspace_us_west_01"
        },
        {
          "label": "live_workspace_frankfurt_02"
        },
        {
          "label": "live_workspace_zurich_01"
        },
        {
          "label": "ecommerce_analytics_api"
        }
      ]
    }
  },
  {
    "id": "filterbar-07",
    "name": "Filterbar 7",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 7",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": []
    }
  },
  {
    "id": "filterbar-08",
    "name": "Filterbar 8",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 8 (alphabetical, Reverse alphabetical, Created at)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [],
      "items": [
        {
          "label": "alphabetical",
          "value": "alphabetical"
        },
        {
          "label": "Reverse alphabetical"
        },
        {
          "label": "Created at",
          "value": "created-at"
        },
        {
          "label": "Last day",
          "value": "last-day"
        }
      ]
    }
  },
  {
    "id": "filterbar-09",
    "name": "Filterbar 9",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 9",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": []
    }
  },
  {
    "id": "filterbar-10",
    "name": "Filterbar 10",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 10 (Last day, Last 15 days, Last 30 days) — date picker",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "date_picker"
      ],
      "items": [
        {
          "label": "Last day",
          "value": "last-day"
        },
        {
          "label": "Last 15 days",
          "value": "last-15-days"
        },
        {
          "label": "Last 30 days",
          "value": "last-30-days"
        },
        {
          "label": "Last 60 days",
          "value": "last-60-days"
        }
      ]
    }
  },
  {
    "id": "filterbar-11",
    "name": "Filterbar 11",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 11 (Switzerland, Germany, Austria) — filter select, date picker",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "multi_col",
        "date_picker"
      ],
      "items": [
        {
          "label": "Switzerland",
          "value": "switzerland"
        },
        {
          "label": "Germany",
          "value": "germany"
        },
        {
          "label": "Austria",
          "value": "austria"
        },
        {
          "label": "Italy",
          "value": "italy"
        }
      ]
    }
  },
  {
    "id": "filterbar-12",
    "name": "Filterbar 12",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 12 (Address, Product_id, Amount) — filter select, date picker",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "input",
        "multi_col",
        "date_picker"
      ],
      "items": [
        {
          "label": "Address",
          "value": "address"
        },
        {
          "label": "Product_id",
          "value": "product_id"
        },
        {
          "label": "Amount",
          "value": "amount"
        },
        {
          "label": "Status",
          "value": "status"
        }
      ]
    }
  },
  {
    "id": "filterbar-13",
    "name": "Filterbar 13",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 13 (Booking amount, Transaction ID, Acquisition costs) — filter select, date picker",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "input",
        "multi_col",
        "date_picker"
      ],
      "items": [
        {
          "label": "Booking amount",
          "value": "booking-amount"
        },
        {
          "label": "Transaction ID",
          "value": "transaction-id"
        },
        {
          "label": "Acquisition costs"
        },
        {
          "label": "Number of guests",
          "value": "number-of-guests"
        }
      ]
    }
  },
  {
    "id": "filterbar-14",
    "name": "Filterbar 14",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 14 (Developer, Designer, Manager) — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select"
      ],
      "items": [
        {
          "label": "Developer",
          "value": "Developer"
        },
        {
          "label": "Designer",
          "value": "Designer"
        },
        {
          "label": "Manager",
          "value": "Manager"
        }
      ]
    }
  },
  {
    "id": "filterbar-15",
    "name": "Filterbar 15",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 15 (Greater than, Less than, Equal to) — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "input"
      ],
      "items": [
        {
          "label": "Greater than",
          "value": "greater-than"
        },
        {
          "label": "Less than",
          "value": "less-than"
        },
        {
          "label": "Equal to",
          "value": "equal-to"
        },
        {
          "label": "Between",
          "value": "is-between"
        }
      ]
    }
  },
  {
    "id": "filterbar-16",
    "name": "Filterbar 16",
    "categoryId": "filterbar",
    "categoryName": "Filterbar",
    "prismCategory": "Controls",
    "previewBlockId": "filterbar_control",
    "description": "Filterbar 16 (Engineering, Marketing, Sales) — row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "checkbox"
      ],
      "items": [
        {
          "label": "Engineering",
          "value": "Engineering"
        },
        {
          "label": "Marketing",
          "value": "Marketing"
        },
        {
          "label": "Sales",
          "value": "Sales"
        },
        {
          "label": "Human Resources",
          "value": "Human Resources"
        }
      ]
    }
  },
  {
    "id": "file-upload-01",
    "name": "File Upload 1",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "Set up your first workspace (Workspace name)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Set up your first workspace",
      "subtext": "You are only allowed to upload CSV, XLSX or XLS files.",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Workspace name"
        }
      ]
    }
  },
  {
    "id": "file-upload-02",
    "name": "File Upload 2",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "Set up your first cloud storage (Bucket name, Visibility, File(s) upload) — filter select, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Set up your first cloud storage",
      "traits": [
        "select",
        "input",
        "summary_list"
      ],
      "items": [
        {
          "label": "Bucket name"
        },
        {
          "label": "Visibility"
        },
        {
          "label": "File(s) upload"
        },
        {
          "label": "Upload"
        }
      ]
    }
  },
  {
    "id": "file-upload-03",
    "name": "File Upload 3",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload (Upload) — ProgressBar, badges",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "progress_bar",
        "badge"
      ],
      "items": [
        {
          "label": "Upload"
        }
      ]
    }
  },
  {
    "id": "file-upload-04",
    "name": "File Upload 4",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload (Upload) — badges",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "badge"
      ],
      "items": [
        {
          "label": "Upload"
        }
      ]
    }
  },
  {
    "id": "file-upload-05",
    "name": "File Upload 5",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload — ProgressBar, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "progress_bar",
        "summary_list"
      ]
    }
  },
  {
    "id": "file-upload-06",
    "name": "File Upload 6",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload (Upload) — badges (Layout #06)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "badge"
      ],
      "items": [
        {
          "label": "Upload"
        }
      ]
    }
  },
  {
    "id": "file-upload-07",
    "name": "File Upload 7",
    "categoryId": "file-upload",
    "categoryName": "File Upload",
    "prismCategory": "Controls",
    "previewBlockId": "file_upload_dropzone",
    "description": "File Upload (Upload) — ProgressBar, badges (Layout #07)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "File Upload",
      "subtext": "Drag and drop or",
      "traits": [
        "progress_bar",
        "badge"
      ],
      "items": [
        {
          "label": "Upload"
        }
      ]
    }
  },
  {
    "id": "table-action-01",
    "name": "Table Action 1",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 1 (sales_by_day_api, marketing_campaign, sales_campaign)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "table"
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
    }
  },
  {
    "id": "table-action-02",
    "name": "Table Action 2",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 2 (sales_by_day_api, marketing_campaign, sales_campaign)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "table"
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
    }
  },
  {
    "id": "table-action-03",
    "name": "Table Action 3",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 3 (sales_by_day_api, marketing_campaign, sales_campaign)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "table"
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
    }
  },
  {
    "id": "table-action-04",
    "name": "Table Action 4",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 4 (sales_by_day_api, marketing_campaign, sales_campaign) — filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "table-action-05",
    "name": "Table Action 5",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 5 (sales_by_day_api, marketing_campaign, sales_campaign) — filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table"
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
      ],
      "columns": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "table-action-06",
    "name": "Table Action 6",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 6 (sales_by_day_api, marketing_campaign, sales_campaign) — filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table"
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
      ],
      "columns": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "table-action-07",
    "name": "Table Action 7",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 7 (sales_by_day_api, marketing_campaign, sales_campaign) — filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table"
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
      ],
      "columns": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "table-action-08",
    "name": "Table Action 8",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 8 (sales_by_day_api, marketing_campaign, sales_campaign) — filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table"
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
      ],
      "columns": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "table-action-09",
    "name": "Table Action 9",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 9 (sales_by_day_api, marketing_campaign, sales_campaign) — badges, filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "select",
        "checkbox",
        "table",
        "badge"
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
      ],
      "columns": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "table-action-10",
    "name": "Table Action 10",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 10 (sales_by_day_api, marketing_campaign, sales_campaign) — badges, filter select, row checkboxes",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "selected",
      "traits": [
        "select",
        "checkbox",
        "table",
        "badge"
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
      ],
      "columns": [
        "",
        "",
        ""
      ]
    }
  },
  {
    "id": "table-action-11",
    "name": "Table Action 11",
    "categoryId": "table-actions",
    "categoryName": "Table Actions",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Table Action 11 (All)",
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
          "value": "0"
        }
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-01",
    "name": "Pagination 1",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 1 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-02",
    "name": "Pagination 2",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 2 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-03",
    "name": "Pagination 3",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 3 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Showing",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-04",
    "name": "Pagination 4",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 4 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-05",
    "name": "Pagination 5",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 5 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page of",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-06",
    "name": "Pagination 6",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 6 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page of",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-07",
    "name": "Pagination 7",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 7 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page of",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "pagination-08",
    "name": "Pagination 8",
    "categoryId": "table-pagination",
    "categoryName": "Table Pagination",
    "prismCategory": "Tables",
    "previewBlockId": "table_actions_pagination",
    "description": "Pagination 8 (sales_by_day_api, marketing_campaign, sales_campaign) — badges",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "subtext": "Page of",
      "traits": [
        "table",
        "badge"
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
      ],
      "columns": [
        ""
      ]
    }
  },
  {
    "id": "login-01",
    "name": "Login 1",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Log in or create account (Email, Sign in, john@company.com)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Log in or create account",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Sign in"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "login-02",
    "name": "Login 2",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Log in or create account (Email, Password, Sign in)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Log in or create account",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Sign in"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "login-03",
    "name": "Login 3",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Welcome Back (Email, Password, Sign in)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome Back",
      "subtext": "Enter your credentials to access your account.",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Sign in"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "login-04",
    "name": "Login 4",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to your account (Email, Password, Sign in)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to your account",
      "subtext": "Company",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Sign in"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "login-05",
    "name": "Login 5",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Create new account for workspace (Name, Email, Password) — row checkboxes",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Create new account for workspace",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "input",
        "checkbox"
      ],
      "items": [
        {
          "label": "Name"
        },
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Confirm password"
        }
      ]
    }
  },
  {
    "id": "login-06",
    "name": "Login 6",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to your account (Email, Password, Sign in) — action footer",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to your account",
      "subtext": "Company",
      "traits": [
        "input",
        "footer_link"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Sign in"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "login-07",
    "name": "Login 7",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to Platform (Continue with Email) — badges",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to Platform",
      "subtext": "By signing in, you agree to our",
      "traits": [
        "badge"
      ],
      "items": [
        {
          "label": "Continue with Email"
        }
      ]
    }
  },
  {
    "id": "login-08",
    "name": "Login 8",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Sign in to Platform (Email, Password, Continue)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Sign in to Platform",
      "subtext": "Do not have an account?",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Continue"
        },
        {
          "label": "Sign in with SSO"
        }
      ]
    }
  },
  {
    "id": "login-09",
    "name": "Login 9",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Get started now (Email, Password, Continue)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Get started now",
      "subtext": "Enter your credentials to access your account",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Continue"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "login-10",
    "name": "Login 10",
    "categoryId": "logins",
    "categoryName": "Logins",
    "prismCategory": "Layout",
    "previewBlockId": "logins_preview",
    "description": "Get started now (Email, Password, Continue) (Layout #10)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Get started now",
      "subtext": "Enter your credentials to access your account",
      "traits": [
        "input",
        "multi_col"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Password"
        },
        {
          "label": "Continue"
        },
        {
          "label": "john@company.com"
        }
      ]
    }
  },
  {
    "id": "spark-chart-01",
    "name": "Spark Chart 1",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 1 — SparkChart",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "spark"
      ]
    }
  },
  {
    "id": "spark-chart-02",
    "name": "Spark Chart 2",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 2 — SparkChart, summary breakdown",
    "defaultW": 6,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "subtext": "Watchlist",
      "traits": [
        "spark",
        "summary_list"
      ]
    }
  },
  {
    "id": "spark-chart-03",
    "name": "Spark Chart 3",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 3 — tabs: /Trending/Watchlist, SparkChart, summary breakdown",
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
      ]
    }
  },
  {
    "id": "spark-chart-04",
    "name": "Spark Chart 4",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 4 (Monthly active users, Monthly sessions, Monthly user growth) — SparkChart",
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
          "value": "341"
        },
        {
          "label": "Monthly sessions",
          "value": "1,530"
        },
        {
          "label": "Monthly user growth",
          "value": "4.9%"
        }
      ]
    }
  },
  {
    "id": "spark-chart-05",
    "name": "Spark Chart 5",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 5 (Doorbell, Inc., Solid Bit Holding, Off Running AG) — SparkChart",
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
          "positive": true
        },
        {
          "label": "Solid Bit Holding",
          "delta": "-0.9%",
          "positive": false
        },
        {
          "label": "Off Running AG",
          "delta": "+4.1%",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "spark-chart-06",
    "name": "Spark Chart 6",
    "categoryId": "spark-charts",
    "categoryName": "Spark Charts",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Spark Chart 6 (Dow Jones, SMI, S&P 500) — SparkChart",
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
          "positive": false
        },
        {
          "label": "SMI",
          "delta": "+4.1%",
          "positive": true
        },
        {
          "label": "S&P 500",
          "delta": "-6.9%",
          "positive": false
        }
      ]
    }
  },
  {
    "id": "bar-list-01",
    "name": "Bar List 1",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Bar List 1 (/home, /blocks, /components) — BarList",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "subtext": "Top pages",
      "traits": [
        "bar_list"
      ],
      "items": [
        {
          "label": "/home",
          "value": "2019"
        },
        {
          "label": "/blocks",
          "value": "1053"
        },
        {
          "label": "/components",
          "value": "997"
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "982"
        }
      ]
    }
  },
  {
    "id": "bar-list-02",
    "name": "Bar List 2",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Pages (/home, /blocks, /components) — BarList",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Pages",
      "subtext": "Top pages",
      "traits": [
        "input",
        "bar_list",
        "status_pill"
      ],
      "items": [
        {
          "label": "/home",
          "value": "2019"
        },
        {
          "label": "/blocks",
          "value": "1053"
        },
        {
          "label": "/components",
          "value": "997"
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "982"
        }
      ]
    }
  },
  {
    "id": "bar-list-03",
    "name": "Bar List 3",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "category_bar",
    "description": "Top 5 pages (/home, /blocks, /components) — BarList",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Top 5 pages",
      "subtext": "Website visitors",
      "traits": [
        "input",
        "bar_list",
        "status_pill"
      ],
      "items": [
        {
          "label": "/home",
          "value": "2019"
        },
        {
          "label": "/blocks",
          "value": "1053"
        },
        {
          "label": "/components",
          "value": "997"
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "982"
        }
      ]
    }
  },
  {
    "id": "bar-list-04",
    "name": "Bar List 4",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Order overview (ID-2340, ID-2344, ID-1385) — ProgressBar, summary breakdown",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Order overview",
      "subtext": "*]:bg-gray-200 [&>*]:dark:bg-gray-700\"",
      "traits": [
        "input",
        "progress_bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "ID-2340"
        },
        {
          "label": "ID-2344"
        },
        {
          "label": "ID-1385"
        },
        {
          "label": "ID-1393"
        }
      ]
    }
  },
  {
    "id": "bar-list-05",
    "name": "Bar List 5",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Order overview (ID-2340, ID-2344, ID-1385) — ProgressBar, summary breakdown (Layout #05)",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Order overview",
      "subtext": "*]:bg-gray-200 [&>*]:dark:bg-gray-800\"",
      "traits": [
        "input",
        "progress_bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "ID-2340"
        },
        {
          "label": "ID-2344"
        },
        {
          "label": "ID-1385"
        },
        {
          "label": "ID-1393"
        }
      ]
    }
  },
  {
    "id": "bar-list-06",
    "name": "Bar List 6",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "category_bar",
    "description": "Bar List 6 (United States of America, India, Germany) — tabs: /Country/City, BarList",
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
          "value": "2422"
        },
        {
          "label": "India",
          "value": "1560"
        },
        {
          "label": "Germany",
          "value": "680"
        },
        {
          "label": "Brazil",
          "value": "580"
        }
      ],
      "tabs": [
        "Country",
        "City"
      ]
    }
  },
  {
    "id": "bar-list-07",
    "name": "Bar List 7",
    "categoryId": "bar-lists",
    "categoryName": "Bar Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "ranked_bar_list",
    "description": "Visitors (United States of America, India, Germany) — BarList, badges",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Visitors",
      "traits": [
        "bar_list",
        "badge"
      ],
      "items": [
        {
          "label": "United States of America",
          "value": "5422"
        },
        {
          "label": "India",
          "value": "3560"
        },
        {
          "label": "Germany",
          "value": "680"
        },
        {
          "label": "Brazil",
          "value": "580"
        }
      ]
    }
  },
  {
    "id": "tracker-01",
    "name": "Tracker 1",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Lena's Website — badges",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "tracker",
        "badge"
      ]
    }
  },
  {
    "id": "tracker-02",
    "name": "Tracker 2",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "Lena's Website — badges (Layout #02)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "tracker",
        "badge"
      ]
    }
  },
  {
    "id": "tracker-03",
    "name": "Tracker 3",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Scanned databases: — badges, action footer",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Scanned databases",
      "traits": [
        "tracker",
        "badge",
        "footer_link"
      ]
    }
  },
  {
    "id": "tracker-04",
    "name": "Tracker 4",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "Lena's Website — badges, summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "tracker",
        "badge",
        "summary_list"
      ]
    }
  },
  {
    "id": "tracker-05",
    "name": "Tracker 5",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Lena's Website — badges (Layout #05)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Lena's Website",
      "subtext": "example.com",
      "traits": [
        "accordion",
        "tracker",
        "badge"
      ]
    }
  },
  {
    "id": "tracker-06",
    "name": "Tracker 6",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "Emma's Online-Shop — left accent stripe",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Emma's Online-Shop",
      "traits": [
        "tracker",
        "accent_bar"
      ]
    }
  },
  {
    "id": "tracker-07",
    "name": "Tracker 7",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "Platform status",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Platform status",
      "subtext": "Last updated on Dec 27 at 03:12am PST",
      "traits": [
        "accordion",
        "tracker"
      ]
    }
  },
  {
    "id": "tracker-08",
    "name": "Tracker 8",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "All services are online",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "All services are online",
      "subtext": "{tooltip === 'Operational' ? (",
      "traits": [
        "tracker"
      ]
    }
  },
  {
    "id": "tracker-09",
    "name": "Tracker 9",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "uptime_tracker",
    "description": "All services are online — left accent stripe",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "All services are online",
      "traits": [
        "tracker",
        "accent_bar"
      ]
    }
  },
  {
    "id": "tracker-10",
    "name": "Tracker 10",
    "categoryId": "status-monitoring",
    "categoryName": "Status Monitoring",
    "prismCategory": "Monitoring",
    "previewBlockId": "incident_sla_card",
    "description": "All services are online — action footer, left accent stripe",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "All services are online",
      "traits": [
        "tracker",
        "accent_bar",
        "footer_link"
      ]
    }
  },
  {
    "id": "badge-01",
    "name": "Badge 1",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Outlined trend delta badges (9.3%, 1.9%, 0.6%) — compact ring style",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "outline"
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
    }
  },
  {
    "id": "badge-02",
    "name": "Badge 2",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Tinted solid trend badges (9.3%, 1.9%, 0.6%) — soft fill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "soft_fill"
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
    }
  },
  {
    "id": "badge-03",
    "name": "Badge 3",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Ringed tinted trend badges (9.3%, 1.9%, 0.6%) — bordered fill",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "ring_fill"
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
    }
  },
  {
    "id": "badge-04",
    "name": "Badge 4",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Split icon-box delta badges (13.3%, 1.9%, 0.6%) — boxed trend icon",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "trend_arrow",
        "split_icon"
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
    }
  },
  {
    "id": "badge-05",
    "name": "Badge 5",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Status-and-delta pill badges (In progress +5.1%, Obsolete -0.6%)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "status_pair"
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
    }
  },
  {
    "id": "badge-06",
    "name": "Badge 6",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Dismissible squared filter tags (Department: Sales ×) — rounded-md",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "removable",
        "split_key"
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
    }
  },
  {
    "id": "badge-07",
    "name": "Badge 7",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Dismissible pill filter tags (Department: Sales ×) — rounded-full",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "removable",
        "split_key"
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
    }
  },
  {
    "id": "badge-08",
    "name": "Badge 8",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Security & verification split badges (Protection, Audit, Access)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "icon_split"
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
    }
  },
  {
    "id": "badge-09",
    "name": "Badge 9",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "User avatar pill chips (John Doe, Elena Rostova)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "avatar"
      ],
      "items": [
        {
          "label": "John Doe"
        },
        {
          "label": "Elena Rostova"
        }
      ]
    }
  },
  {
    "id": "badge-10",
    "name": "Badge 10",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Removable user avatar chips (John Doe ×, Elena Rostova ×)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "pill",
        "avatar",
        "removable"
      ],
      "items": [
        {
          "label": "John Doe"
        },
        {
          "label": "Elena Rostova"
        }
      ]
    }
  },
  {
    "id": "badge-11",
    "name": "Badge 11",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "High-contrast split status badges (Major incident | Updates, Operational)",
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
    }
  },
  {
    "id": "badge-12",
    "name": "Badge 12",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Gradient glow accent tags (Deploy, Preview, Ship)",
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
    }
  },
  {
    "id": "badge-13",
    "name": "Badge 13",
    "categoryId": "badges",
    "categoryName": "Badges",
    "prismCategory": "Controls",
    "previewBlockId": "badges_showcase",
    "description": "Elevated icon action chips (Create, Share, Stack)",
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
    }
  },
  {
    "id": "empty-state-01",
    "name": "Empty state 1",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Total API requests",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Total API requests",
      "subtext": "No data to show",
      "traits": []
    }
  },
  {
    "id": "empty-state-02",
    "name": "Empty state 2",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Total API requests (Layout #02)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Total API requests",
      "subtext": "No data to show",
      "traits": []
    }
  },
  {
    "id": "empty-state-03",
    "name": "Empty state 3",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Total API requests (Layout #03)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Total API requests",
      "subtext": "No data available",
      "traits": []
    }
  },
  {
    "id": "empty-state-04",
    "name": "Empty state 4",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_circle_goal",
    "description": "Capacity (Storage used, Members, API requests) — ProgressCircle",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Capacity",
      "subtext": "No activity measured yet.",
      "traits": [
        "progress_circle",
        "multi_col"
      ],
      "items": [
        {
          "label": "Storage used",
          "value": "0/10GB"
        },
        {
          "label": "Members",
          "value": "0/50"
        },
        {
          "label": "API requests",
          "value": "0/100K"
        }
      ]
    }
  },
  {
    "id": "empty-state-05",
    "name": "Empty state 5",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_circle_goal",
    "description": "Overview (Storage, API requests, Web analytics) — ProgressCircle, action footer",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Overview",
      "traits": [
        "progress_circle",
        "footer_link",
        "multi_col"
      ],
      "items": [
        {
          "label": "Storage",
          "value": "0"
        },
        {
          "label": "API requests",
          "value": "0"
        },
        {
          "label": "Web analytics",
          "value": "0"
        }
      ]
    }
  },
  {
    "id": "empty-state-06",
    "name": "Empty state 6",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Requests (Successful requests, Errors, Online shop) — tabs: /Ratio/Successful requests, action footer",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Requests",
      "traits": [
        "tabs",
        "footer_link"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "--"
        },
        {
          "label": "Errors",
          "value": "--"
        },
        {
          "label": "Online shop",
          "value": "--"
        },
        {
          "label": "Blog",
          "value": "--"
        }
      ],
      "tabs": [
        "Ratio",
        "Successful requests",
        "Errors"
      ]
    }
  },
  {
    "id": "empty-state-07",
    "name": "Empty state 7",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Sales and profit overview (Sales, Profit)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Sales and profit overview",
      "traits": [],
      "items": [
        {
          "label": "Sales",
          "value": "--"
        },
        {
          "label": "Profit",
          "value": "--"
        }
      ]
    }
  },
  {
    "id": "empty-state-08",
    "name": "Empty state 8",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "stacked_area_card",
    "description": "Revenue and profit overview (Profit vs Revenue) — left accent stripe",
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
      ]
    }
  },
  {
    "id": "empty-state-09",
    "name": "Empty state 9",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Dashboard (Enable Analytics) — tabs: Overview/Detail, action footer",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Dashboard",
      "subtext": "View and analyze current stats about your business",
      "traits": [
        "tabs",
        "footer_link"
      ],
      "items": [
        {
          "label": "Enable Analytics"
        }
      ],
      "tabs": [
        "Overview",
        "Detail"
      ]
    }
  },
  {
    "id": "empty-state-10",
    "name": "Empty state 10",
    "categoryId": "empty-states",
    "categoryName": "Empty States",
    "prismCategory": "Narrative",
    "previewBlockId": "empty_state_card",
    "description": "Dashboard — tabs: Overview/Detail, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Dashboard",
      "subtext": "View and analyze current stats about your business",
      "traits": [
        "tabs",
        "summary_list",
        "multi_col"
      ],
      "tabs": [
        "Overview",
        "Detail"
      ]
    }
  },
  {
    "id": "banner-01",
    "name": "Banner 1",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace (Get started) — inline callout",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Start with our step-by-step guide to configure the workspace to your",
      "traits": [
        "callout"
      ],
      "items": [
        {
          "label": "Get started"
        }
      ]
    }
  },
  {
    "id": "banner-02",
    "name": "Banner 2",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace (Get started) — inline callout (Layout #02)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Start with our step-by-step guide to configure the workspace to",
      "traits": [
        "callout"
      ],
      "items": [
        {
          "label": "Get started"
        }
      ]
    }
  },
  {
    "id": "banner-03",
    "name": "Banner 3",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace (How it works, Get started, Examples gallery) — inline callout",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Follow the steps below or browse our developer documentation to start",
      "traits": [
        "callout",
        "multi_col"
      ],
      "items": [
        {
          "label": "How it works"
        },
        {
          "label": "Get started"
        },
        {
          "label": "Examples gallery"
        }
      ]
    }
  },
  {
    "id": "banner-04",
    "name": "Banner 4",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Welcome to your workspace (How it works, Get started, Examples gallery) — inline callout (Layout #04)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to your workspace",
      "subtext": "Follow the steps below or browse our developer documentation to start",
      "traits": [
        "callout",
        "multi_col"
      ],
      "items": [
        {
          "label": "How it works"
        },
        {
          "label": "Get started"
        },
        {
          "label": "Examples gallery"
        }
      ]
    }
  },
  {
    "id": "banner-05",
    "name": "Banner 5",
    "categoryId": "banners",
    "categoryName": "Banners",
    "prismCategory": "Narrative",
    "previewBlockId": "announcement_banner",
    "description": "Create your first dashboard (Connect data, Add metrics, Create report) — inline callout",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Create your first dashboard",
      "subtext": "Set up your first dashboard. Connect to a data source, create metrics",
      "traits": [
        "callout",
        "multi_col"
      ],
      "items": [
        {
          "label": "Connect data"
        },
        {
          "label": "Add metrics"
        },
        {
          "label": "Create report"
        }
      ]
    }
  },
  {
    "id": "table-01",
    "name": "Table 1",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, sales_campaign)",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill"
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
      ],
      "columns": [
        "Workspace",
        "Owner",
        "Status",
        "Region",
        "Capacity"
      ]
    }
  },
  {
    "id": "table-02",
    "name": "Table 2",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment)",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "99%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "80%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "80%",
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
    }
  },
  {
    "id": "table-03",
    "name": "Table 3",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) (Layout #03)",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "31.1%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "81.3%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40.8%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "51.4%",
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
    }
  },
  {
    "id": "table-04",
    "name": "Table 4",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) — badges",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "badge",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "99%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "80%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "80%",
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
    }
  },
  {
    "id": "table-05",
    "name": "Table 5",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) — ProgressCircle",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "progress_circle",
        "table",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "31.1",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "81.3",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40.8",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "51.4",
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
    }
  },
  {
    "id": "table-06",
    "name": "Table 6",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) (Layout #06)",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "table",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "31.1%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "81.3%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40.8%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "51.4%",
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
    }
  },
  {
    "id": "table-07",
    "name": "Table 7",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) — filter select",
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
          "value": "31.1%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "81.3%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40.8%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "51.4%",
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
    }
  },
  {
    "id": "table-08",
    "name": "Table 8",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) — filter select (Layout #08)",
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
          "value": "31.1%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "81.3%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40.8%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "51.4%",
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
    }
  },
  {
    "id": "table-09",
    "name": "Table 9",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (sales_by_day_api, marketing_campaign, test_environment) — SparkChart",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspaces",
      "subtext": "Overview of all registered workspaces within your organization.",
      "traits": [
        "spark",
        "table",
        "status_pill"
      ],
      "items": [
        {
          "label": "sales_by_day_api",
          "value": "31.1%",
          "delta": "Live"
        },
        {
          "label": "marketing_campaign",
          "value": "81.3%",
          "delta": "Live"
        },
        {
          "label": "test_environment",
          "value": "40.8%",
          "delta": "Inactive"
        },
        {
          "label": "sales_campaign",
          "value": "51.4%",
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
    }
  },
  {
    "id": "table-10",
    "name": "Table 10",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Table 10",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": []
    }
  },
  {
    "id": "table-11",
    "name": "Table 11",
    "categoryId": "tables",
    "categoryName": "Tables",
    "prismCategory": "Tables",
    "previewBlockId": "compact_billing_table",
    "description": "Cohort Retention [, Week]",
    "defaultW": 12,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Cohort Retention",
      "subtext": "Track customer engagement patterns and analyze support trends across",
      "traits": [
        "table"
      ],
      "columns": [
        "",
        "Week"
      ]
    }
  },
  {
    "id": "kpi-card-01",
    "name": "Kpi Card 1",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "Kpi Card 1 (Unique visitors, Bounce rate, Visit duration)",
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
          "value": "10,450",
          "delta": "-12.5%",
          "positive": false
        },
        {
          "label": "Bounce rate",
          "value": "56.1%",
          "delta": "+1.8%",
          "positive": true
        },
        {
          "label": "Visit duration",
          "value": "5.2min",
          "delta": "+19.7%",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-02",
    "name": "KPI Card 2",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 2 (Daily active users, Weekly sessions, Duration) — badges",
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
          "value": "3,450",
          "delta": "+12.1%",
          "positive": true
        },
        {
          "label": "Weekly sessions",
          "value": "1,342",
          "delta": "-9.8%",
          "positive": false
        },
        {
          "label": "Duration",
          "value": "5.2min",
          "delta": "+7.7%",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-03",
    "name": "KPI Card 3",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 3 (Recurring revenue, Total users, User growth)",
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
          "value": "$34.1K",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Total users",
          "value": "500.1K",
          "delta": "+19.2%",
          "positive": true
        },
        {
          "label": "User growth",
          "value": "11.3%",
          "delta": "-1.2%",
          "positive": false
        }
      ]
    }
  },
  {
    "id": "kpi-card-04",
    "name": "KPI Card 4",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 4 (Monthly recurring revenue, Users, User growth) — action footer",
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
          "value": "$34.1K",
          "delta": "+6.1%",
          "positive": true
        },
        {
          "label": "Users",
          "value": "500.1K",
          "delta": "+19.2%",
          "positive": true
        },
        {
          "label": "User growth",
          "value": "11.3%",
          "delta": "-1.2%",
          "positive": false
        }
      ]
    }
  },
  {
    "id": "kpi-card-05",
    "name": "KPI Card 5",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_delta_bar_card",
    "description": "KPI Card 5 (Monthly active users, Monthly sessions, Monthly page views) — prior-period delta",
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
          "value": "340",
          "delta": "400",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "672",
          "delta": "350",
          "positive": true
        },
        {
          "label": "Monthly page views",
          "value": "3,290",
          "delta": "3,012",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-06",
    "name": "KPI Card 6",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 6 (Daily active users, Weekly sessions, Duration)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Daily active users",
          "value": "3,450",
          "delta": "12.1%",
          "positive": true
        },
        {
          "label": "Weekly sessions",
          "value": "1,342",
          "delta": "9.8%",
          "positive": false
        },
        {
          "label": "Duration",
          "value": "5.2min",
          "delta": "7.7%",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-07",
    "name": "KPI Card 7",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_delta_bar_card",
    "description": "KPI Card 7 (Monthly active users, Monthly sessions, Monthly page views) — badges, prior-period delta",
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
          "value": "340",
          "delta": "400",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "672",
          "delta": "350",
          "positive": true
        },
        {
          "label": "Monthly page views",
          "value": "3,290",
          "delta": "3,012",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-08",
    "name": "KPI Card 8",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_delta_bar_card",
    "description": "KPI Card 8 (Monthly active users, Monthly sessions, Monthly page views) — prior-period delta",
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
          "value": "340",
          "delta": "400",
          "positive": false
        },
        {
          "label": "Monthly sessions",
          "value": "672",
          "delta": "350",
          "positive": true
        },
        {
          "label": "Monthly page views",
          "value": "3,290",
          "delta": "3,012",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-09",
    "name": "KPI Card 9",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 9 (Monthly active users, Monthly sessions, Monthly user growth) — left accent stripe",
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
          "value": "996",
          "delta": "+1.3%"
        },
        {
          "label": "Monthly sessions",
          "value": "1,672",
          "delta": "+9.1%"
        },
        {
          "label": "Monthly user growth",
          "value": "5.1%",
          "delta": "-4.8%"
        }
      ]
    }
  },
  {
    "id": "kpi-card-10",
    "name": "KPI Card 10",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_marker_bar_card",
    "description": "KPI Card 10 (Daily active users, Weekly sessions, Open issues)",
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
          "value": "345",
          "delta": "within",
          "positive": true
        },
        {
          "label": "Weekly sessions",
          "value": "254",
          "delta": "critical",
          "positive": false
        },
        {
          "label": "Open issues",
          "value": "34",
          "delta": "observe"
        }
      ]
    }
  },
  {
    "id": "kpi-card-11",
    "name": "KPI Card 11",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_marker_bar_card",
    "description": "KPI Card 11 (Europe, North America, Asia)",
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
          "value": "$10,023",
          "delta": "observe"
        },
        {
          "label": "North America",
          "value": "$14,092",
          "delta": "within",
          "positive": true
        },
        {
          "label": "Asia",
          "value": "$113,232",
          "delta": "critical",
          "positive": false
        }
      ]
    }
  },
  {
    "id": "kpi-card-12",
    "name": "KPI Card 12",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "Plan overview (Workspaces, Dashboards, Chart widgets) — ProgressCircle",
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
          "value": "20"
        },
        {
          "label": "Dashboards",
          "value": "10"
        },
        {
          "label": "Chart widgets",
          "value": "0"
        }
      ]
    }
  },
  {
    "id": "kpi-card-13",
    "name": "KPI Card 13",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "KPI Card 13 (HR, Marketing, Finance) — ProgressCircle, action footer",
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
          "value": "25"
        },
        {
          "label": "Marketing",
          "value": "55"
        },
        {
          "label": "Finance",
          "value": "85"
        }
      ]
    }
  },
  {
    "id": "kpi-card-14",
    "name": "KPI Card 14",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 14 (Baer Limited, QuantData Holding, Not Normal, Inc.) — SparkChart",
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
          "value": "$49.33",
          "delta": "-9.85",
          "positive": false
        },
        {
          "label": "QuantData Holding",
          "value": "$129.10",
          "delta": "+12.10",
          "positive": true
        },
        {
          "label": "Not Normal, Inc.",
          "value": "$89.80",
          "delta": "+7.50",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "kpi-card-15",
    "name": "KPI Card 15",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_bar_quota",
    "description": "KPI Card 15 (Requests, Credits, Storage) — ProgressBar",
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
          "value": "996",
          "delta": "10,000"
        },
        {
          "label": "Credits",
          "value": "$672",
          "delta": "$1,000"
        },
        {
          "label": "Storage",
          "value": "1.85",
          "delta": "10GB"
        }
      ]
    }
  },
  {
    "id": "kpi-card-16",
    "name": "KPI Card 16",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "Web vitals scores (Performance, Accessibility, SEO) — ProgressCircle",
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
          "value": "91"
        },
        {
          "label": "Accessibility",
          "value": "65"
        },
        {
          "label": "SEO",
          "value": "43"
        }
      ]
    }
  },
  {
    "id": "kpi-card-17",
    "name": "KPI Card 17",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 17 (Monthly users, Monthly sessions, Monthly churn (%)) — hover tooltip sync",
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
          "label": "Monthly users"
        },
        {
          "label": "Monthly sessions"
        },
        {
          "label": "Monthly churn (%)"
        }
      ]
    }
  },
  {
    "id": "kpi-card-18",
    "name": "KPI Card 18",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 18 (Monthly users, Monthly sessions, Monthly churn) — prior-period delta, hover tooltip sync",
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
          "label": "Monthly users"
        },
        {
          "label": "Monthly sessions"
        },
        {
          "label": "Monthly churn"
        }
      ]
    }
  },
  {
    "id": "kpi-card-19",
    "name": "KPI Card 19",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "revenue_area_card",
    "description": "KPI Card 19 (Monthly users, Monthly sessions, Monthly revenue) — prior-period delta, hover tooltip sync",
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
          "label": "Monthly users"
        },
        {
          "label": "Monthly sessions"
        },
        {
          "label": "Monthly revenue"
        }
      ]
    }
  },
  {
    "id": "kpi-card-20",
    "name": "KPI Card 20",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 20 — summary breakdown",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "summary_list",
        "multi_col"
      ]
    }
  },
  {
    "id": "kpi-card-21",
    "name": "KPI Card 21",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "category_bar",
    "description": "KPI Card 21 (Completion tokens, Prompt tokens) — CategoryBar, summary breakdown",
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
          "value": "136"
        },
        {
          "label": "Prompt tokens",
          "value": "205"
        }
      ]
    }
  },
  {
    "id": "kpi-card-22",
    "name": "KPI Card 22",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_bar_quota",
    "description": "KPI Card 22 (Completion token, Prompt token) — ProgressBar",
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
          "value": "136"
        },
        {
          "label": "Prompt token",
          "value": "205"
        }
      ]
    }
  },
  {
    "id": "kpi-card-23",
    "name": "KPI Card 23",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "category_bar",
    "description": "Total sales (Direct sales, Retail stores, E-commerce) — CategoryBar",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Total sales",
      "traits": [
        "category_bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Direct sales",
          "value": "$100.5K"
        },
        {
          "label": "Retail stores",
          "value": "$89.5K"
        },
        {
          "label": "E-commerce",
          "value": "$61.2K"
        },
        {
          "label": "Wholesale",
          "value": "$41.2K"
        }
      ]
    }
  },
  {
    "id": "kpi-card-24",
    "name": "KPI Card 24",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 24",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "traits": [
        "multi_col"
      ]
    }
  },
  {
    "id": "kpi-card-25",
    "name": "KPI Card 25",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "category_bar",
    "description": "Current Tickets — CategoryBar, summary breakdown",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Current Tickets",
      "traits": [
        "category_bar",
        "summary_list",
        "multi_col"
      ]
    }
  },
  {
    "id": "kpi-card-26",
    "name": "KPI Card 26",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "progress_circle_goal",
    "description": "SLA Performance — ProgressCircle",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "SLA Performance",
      "traits": [
        "progress_circle",
        "multi_col"
      ]
    }
  },
  {
    "id": "kpi-card-27",
    "name": "KPI Card 27",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "multi_line_chart",
    "description": "Call Volume Trends (Today vs Yesterday)",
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
      ]
    }
  },
  {
    "id": "kpi-card-28",
    "name": "KPI Card 28",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "KPI Card 28",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "subtext": "Cohort Statistics",
      "traits": [
        "multi_col"
      ]
    }
  },
  {
    "id": "kpi-card-29",
    "name": "KPI Card 29",
    "categoryId": "kpi-cards",
    "categoryName": "KPI Cards",
    "prismCategory": "KPIs",
    "previewBlockId": "kpi_goal_card",
    "description": "Overview (Lead-to-Quote Ratio, Project Load, Win Probability)",
    "defaultW": 4,
    "defaultH": 3,
    "hasCharts": true,
    "variant": {
      "heading": "Overview",
      "traits": [],
      "items": [
        {
          "label": "Lead-to-Quote Ratio",
          "value": "59.8%"
        },
        {
          "label": "Project Load",
          "value": "12.9%"
        },
        {
          "label": "Win Probability",
          "value": "85.1%"
        }
      ]
    }
  },
  {
    "id": "page-shell-01",
    "name": "Page Shell 01",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report (Today, Last 7 days, Last 4 weeks) — tabs: Overview/Detail, filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "tabs",
        "select",
        "multi_col"
      ],
      "items": [
        {
          "label": "Today"
        },
        {
          "label": "Last 7 days"
        },
        {
          "label": "Last 4 weeks"
        },
        {
          "label": "Last 12 months"
        }
      ],
      "tabs": [
        "Overview",
        "Detail"
      ]
    }
  },
  {
    "id": "page-shell-02",
    "name": "Page Shell 02",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "select",
        "multi_col"
      ]
    }
  },
  {
    "id": "page-shell-03",
    "name": "Page Shell 03",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Overview (Dashboard, Workspaces, Settings) — tabbed view, filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Overview",
      "traits": [
        "tabs",
        "select",
        "multi_col"
      ],
      "items": [
        {
          "label": "Dashboard"
        },
        {
          "label": "Workspaces"
        },
        {
          "label": "Settings"
        }
      ]
    }
  },
  {
    "id": "page-shell-04",
    "name": "Page Shell 04",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report (Report name)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "input",
        "accordion",
        "multi_col"
      ],
      "items": [
        {
          "label": "Report name"
        }
      ]
    }
  },
  {
    "id": "page-shell-05",
    "name": "Page Shell 05",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report (Report name) (Layout #05)",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "traits": [
        "accordion",
        "multi_col"
      ],
      "items": [
        {
          "label": "Report name"
        }
      ]
    }
  },
  {
    "id": "page-shell-06",
    "name": "Page Shell 06",
    "categoryId": "page-shells",
    "categoryName": "Page Shells",
    "prismCategory": "Layout",
    "previewBlockId": "page_shell_header",
    "description": "Report (Report name) — filter select",
    "defaultW": 12,
    "defaultH": 3,
    "hasCharts": false,
    "variant": {
      "heading": "Report",
      "subtext": "Explore and manage your reports",
      "traits": [
        "select"
      ],
      "items": [
        {
          "label": "Report name"
        }
      ]
    }
  },
  {
    "id": "donut-chart-01",
    "name": "Donut Chart 1",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Total expenses by category (Travel, IT & equipment, Training & development) — summary breakdown",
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
          "value": "6730",
          "delta": "32.1%"
        },
        {
          "label": "IT & equipment",
          "value": "4120",
          "delta": "19.6%"
        },
        {
          "label": "Training & development",
          "value": "3920",
          "delta": "18.6%"
        },
        {
          "label": "Office supplies",
          "value": "3210",
          "delta": "15.3%"
        }
      ]
    }
  },
  {
    "id": "donut-chart-02",
    "name": "Donut Chart 2",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "progress_circle_goal",
    "description": "Sales potential realization ($) (Central Europe, North Europe, China) — ProgressCircle, summary breakdown",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales potential realization ($)",
      "traits": [
        "progress_circle",
        "summary_list"
      ],
      "items": [
        {
          "label": "Central Europe",
          "value": "1.2/2M"
        },
        {
          "label": "North Europe",
          "value": "2/2.8M"
        },
        {
          "label": "China",
          "value": "3.1/4M"
        },
        {
          "label": "Japan",
          "value": "2/2.8M"
        }
      ]
    }
  },
  {
    "id": "donut-chart-03",
    "name": "Donut Chart 3",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Expenses breakdown (Travel, IT & equipment, Training & development) — tabs: By , summary breakdown",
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
          "value": "6730",
          "delta": "32.1%"
        },
        {
          "label": "IT & equipment",
          "value": "4120",
          "delta": "19.6%"
        },
        {
          "label": "Training & development",
          "value": "3920",
          "delta": "18.6%"
        },
        {
          "label": "Office supplies",
          "value": "3210",
          "delta": "15.3%"
        }
      ],
      "tabs": [
        "By category"
      ]
    }
  },
  {
    "id": "donut-chart-04",
    "name": "Donut Chart 4",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Expenses breakdown (Real estate, Stocks & ETFs, Bonds) — tabs: By , summary breakdown",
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
          "value": "2095920",
          "delta": "80.5%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "250120",
          "delta": "9.6%"
        },
        {
          "label": "Bonds",
          "value": "140110",
          "delta": "5.4%"
        },
        {
          "label": "Metals",
          "value": "72980",
          "delta": "2.8%"
        }
      ],
      "tabs": [
        "By category"
      ]
    }
  },
  {
    "id": "donut-chart-05",
    "name": "Donut Chart 5",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Asset allocation (Real estate, Stocks & ETFs, Bonds) — tabs: By , summary breakdown",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Asset allocation",
      "traits": [
        "tabs",
        "donut",
        "summary_list"
      ],
      "items": [
        {
          "label": "Real estate",
          "value": "2095920",
          "delta": "80.5%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "250120",
          "delta": "9.6%"
        },
        {
          "label": "Bonds",
          "value": "140110",
          "delta": "5.4%"
        },
        {
          "label": "Metals",
          "value": "72980",
          "delta": "2.8%"
        }
      ],
      "tabs": [
        "By category"
      ]
    }
  },
  {
    "id": "donut-chart-06",
    "name": "Donut Chart 6",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Asset allocation (Real estate, Stocks & ETFs, Cash & cash equivalent) — summary breakdown, left accent stripe",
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
          "value": "2095920",
          "delta": "84.3%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "250120",
          "delta": "10.1%"
        },
        {
          "label": "Cash & cash equivalent",
          "value": "140110",
          "delta": "5.6%"
        }
      ]
    }
  },
  {
    "id": "donut-chart-07",
    "name": "Donut Chart 7",
    "categoryId": "donut-charts",
    "categoryName": "Donut Charts",
    "prismCategory": "Charts",
    "previewBlockId": "donut_chart_legend",
    "description": "Asset allocation (Real estate, Stocks & ETFs, Metals) — summary breakdown",
    "defaultW": 5,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Asset allocation",
      "subtext": "Total asset value",
      "traits": [
        "donut",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Real estate",
          "value": "2095920",
          "delta": "84.3%"
        },
        {
          "label": "Stocks & ETFs",
          "value": "250120",
          "delta": "10.1%"
        },
        {
          "label": "Metals",
          "value": "160720",
          "delta": "10.1%"
        }
      ]
    }
  },
  {
    "id": "grid-list-01",
    "name": "Grid List 1",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Members (Alissia Stone, Emma Bern, Aaron McFlow) — summary breakdown",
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
          "label": "Alissia Stone"
        },
        {
          "label": "Emma Bern"
        },
        {
          "label": "Aaron McFlow"
        },
        {
          "label": "Thomas Palstein"
        }
      ]
    }
  },
  {
    "id": "grid-list-02",
    "name": "Grid List 2",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Members — summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Members",
      "traits": [
        "summary_list",
        "multi_col"
      ]
    }
  },
  {
    "id": "grid-list-03",
    "name": "Grid List 3",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "compact_billing_table",
    "description": "Members [Name, Storage, Users, Last edited] — tabbed view, summary breakdown, embedded table",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Members",
      "traits": [
        "tabs",
        "table",
        "summary_list",
        "multi_col"
      ],
      "columns": [
        "Name",
        "Storage",
        "Users",
        "Last edited",
        ""
      ]
    }
  },
  {
    "id": "grid-list-04",
    "name": "Grid List 4",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations (Google Drive, Facebook Ads, Notion)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Google Drive",
          "delta": "Connected",
          "positive": true
        },
        {
          "label": "Facebook Ads",
          "delta": "Enable"
        },
        {
          "label": "Notion",
          "delta": "Enable"
        },
        {
          "label": "Slack",
          "delta": "Connected",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "grid-list-05",
    "name": "Grid List 5",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations (Google Drive, Facebook Ads, Notion) (Layout #05)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Google Drive",
          "delta": "Connected",
          "positive": true
        },
        {
          "label": "Facebook Ads",
          "delta": "Enable"
        },
        {
          "label": "Notion",
          "delta": "Enable"
        },
        {
          "label": "Slack",
          "delta": "Connected",
          "positive": true
        }
      ]
    }
  },
  {
    "id": "grid-list-06",
    "name": "Grid List 6",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Grid List 6 (total_sales_api, top_products_by_units_sold_api, top_channels_by_sales_api) — badges",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "multi_col"
      ],
      "items": [
        {
          "label": "total_sales_api",
          "delta": "live"
        },
        {
          "label": "top_products_by_units_sold_api",
          "delta": "inactive"
        },
        {
          "label": "top_channels_by_sales_api",
          "delta": "inactive"
        },
        {
          "label": "top_locations_by_sales_api",
          "delta": "live"
        }
      ]
    }
  },
  {
    "id": "grid-list-07",
    "name": "Grid List 7",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations (Google Drive, Facebook Ads, Notion) (Layout #07)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "subtext": "Installations",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Google Drive"
        },
        {
          "label": "Facebook Ads"
        },
        {
          "label": "Notion"
        },
        {
          "label": "Slack"
        }
      ]
    }
  },
  {
    "id": "grid-list-08",
    "name": "Grid List 8",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Integrations (Google Drive, Facebook Ads, Notion) — badges",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Integrations",
      "subtext": "Installations",
      "traits": [
        "badge",
        "multi_col"
      ],
      "items": [
        {
          "label": "Google Drive",
          "delta": "live"
        },
        {
          "label": "Facebook Ads",
          "delta": "live"
        },
        {
          "label": "Notion",
          "delta": "live"
        },
        {
          "label": "Slack",
          "delta": "live"
        }
      ]
    }
  },
  {
    "id": "grid-list-09",
    "name": "Grid List 9",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "compact_billing_table",
    "description": "Workspaces (Add workspace) — tabbed view, badges, summary breakdown",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Add workspace"
        }
      ],
      "columns": [
        "Name",
        "Storage",
        "Users",
        "Requests/Limit",
        "Status"
      ]
    }
  },
  {
    "id": "grid-list-10",
    "name": "Grid List 10",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Most recent reports (Revenue – By employee and role, Active users – Today, Product Sales – Quarterly Report)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Most recent reports",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Revenue – By employee and role"
        },
        {
          "label": "Active users – Today"
        },
        {
          "label": "Product Sales – Quarterly Report"
        },
        {
          "label": "Customer Feedback – Survey Results"
        }
      ]
    }
  },
  {
    "id": "grid-list-11",
    "name": "Grid List 11",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Most recent reports (Revenue – By employee and role, Active users – Today, Product Sales – Quarterly Report) (Layout #11)",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Most recent reports",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Revenue – By employee and role"
        },
        {
          "label": "Active users – Today"
        },
        {
          "label": "Product Sales – Quarterly Report"
        },
        {
          "label": "Customer Feedback – Survey Results"
        }
      ]
    }
  },
  {
    "id": "grid-list-12",
    "name": "Grid List 12",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Most recent reports (User A, User B, User C) — action footer",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Most recent reports",
      "traits": [
        "footer_link",
        "multi_col"
      ],
      "items": [
        {
          "label": "User A"
        },
        {
          "label": "User B"
        },
        {
          "label": "User C"
        },
        {
          "label": "User D"
        }
      ]
    }
  },
  {
    "id": "grid-list-13",
    "name": "Grid List 13",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "progress_circle_goal",
    "description": "Orders (Paris, France, Zurich, Switzerland, Frankfurt, Germany) — tabbed view, ProgressCircle, badges",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "Paris, France"
        },
        {
          "label": "Zurich, Switzerland"
        },
        {
          "label": "Frankfurt, Germany"
        },
        {
          "label": "St. Gallen, Switzerland"
        }
      ]
    }
  },
  {
    "id": "grid-list-14",
    "name": "Grid List 14",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "progress_circle_goal",
    "description": "Orders (Paris, France, Zurich, Switzerland, Frankfurt, Germany) — tabbed view, ProgressCircle, badges (Layout #14)",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "Paris, France"
        },
        {
          "label": "Zurich, Switzerland"
        },
        {
          "label": "Frankfurt, Germany"
        },
        {
          "label": "St. Gallen, Switzerland"
        }
      ]
    }
  },
  {
    "id": "grid-list-15",
    "name": "Grid List 15",
    "categoryId": "grid-lists",
    "categoryName": "Grid Lists",
    "prismCategory": "Breakdown",
    "previewBlockId": "grid_list_workspaces",
    "description": "Workspaces (users, storage, lastEdited) — tabbed view, badges, toggle switch",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "users",
          "value": "34"
        },
        {
          "label": "storage",
          "value": "5/10GB"
        },
        {
          "label": "lastEdited",
          "value": "1d ago"
        }
      ]
    }
  },
  {
    "id": "bar-chart-01",
    "name": "Bar Chart 1",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales overview (Show same period last year) — toggle switch",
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
          "label": "Show same period last year"
        }
      ]
    }
  },
  {
    "id": "bar-chart-02",
    "name": "Bar Chart 2",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales breakdown by regions (Europe, Asia, North America) — summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales breakdown by regions",
      "subtext": "Check sales of top 3 regions over time",
      "traits": [
        "bar",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "$1.9M"
        },
        {
          "label": "Asia",
          "value": "$4.1M"
        },
        {
          "label": "North America",
          "value": "$10.1M"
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
    }
  },
  {
    "id": "bar-chart-03",
    "name": "Bar Chart 3",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales overview (Last Year vs This Year) — summary breakdown",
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
      ]
    }
  },
  {
    "id": "bar-chart-04",
    "name": "Bar Chart 4",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Online payments (Successful, Refunded, Fraudulent) — tabbed view, summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Online payments",
      "traits": [
        "tabs",
        "bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "Successful",
          "value": "263"
        },
        {
          "label": "Refunded",
          "value": "18"
        },
        {
          "label": "Fraudulent",
          "value": "10"
        }
      ],
      "series": [
        "Successful",
        "Refunded",
        "Fraudulent"
      ]
    }
  },
  {
    "id": "bar-chart-05",
    "name": "Bar Chart 5",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Online payments (Successful, Refunded, Fraudulent) — tabs: , summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Online payments",
      "traits": [
        "tabs",
        "bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "Successful",
          "value": "263"
        },
        {
          "label": "Refunded",
          "value": "18"
        },
        {
          "label": "Fraudulent",
          "value": "10"
        }
      ],
      "series": [
        "Successful",
        "Refunded",
        "Fraudulent"
      ]
    }
  },
  {
    "id": "bar-chart-06",
    "name": "Bar Chart 6",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Sales breakdown by regions (Europe, Asia, North America)",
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
          "value": "$0.7M"
        },
        {
          "label": "Asia",
          "value": "$0.6M"
        },
        {
          "label": "North America",
          "value": "$0.7M"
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
    }
  },
  {
    "id": "bar-chart-07",
    "name": "Bar Chart 7",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Average BPM",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Average BPM",
      "traits": [
        "bar"
      ]
    }
  },
  {
    "id": "bar-chart-08",
    "name": "Bar Chart 8",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Requests (Successful requests, Errors) — summary breakdown, action footer",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Requests",
      "traits": [
        "bar",
        "footer_link",
        "summary_list"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "23450"
        },
        {
          "label": "Errors",
          "value": "1397"
        }
      ],
      "series": [
        "Successful requests",
        "Errors"
      ]
    }
  },
  {
    "id": "bar-chart-09",
    "name": "Bar Chart 9",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Requests (Successful requests, Errors, Online shop) — tabs: /Ratio/Successful requests, summary breakdown, action footer",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "Successful requests",
          "value": "23450"
        },
        {
          "label": "Errors",
          "value": "1397"
        },
        {
          "label": "Online shop",
          "value": "23450"
        },
        {
          "label": "Blog",
          "value": "1397"
        }
      ],
      "tabs": [
        "Ratio",
        "Successful requests",
        "Errors"
      ]
    }
  },
  {
    "id": "bar-chart-10",
    "name": "Bar Chart 10",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Page Views (, ) — hover tooltip sync",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Page Views",
      "traits": [
        "bar",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "{xAxisLabel}"
        },
        {
          "label": "{yAxisLabel}"
        }
      ],
      "series": [
        "Page Views"
      ]
    }
  },
  {
    "id": "bar-chart-11",
    "name": "Bar Chart 11",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "Bidder density (, ) — summary breakdown, hover tooltip sync",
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
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "{xAxisLabel}"
        },
        {
          "label": "{yAxisLabel}"
        }
      ],
      "series": [
        "Density"
      ]
    }
  },
  {
    "id": "bar-chart-12",
    "name": "Bar Chart 12",
    "categoryId": "bar-charts",
    "categoryName": "Bar Charts",
    "prismCategory": "Charts",
    "previewBlockId": "grouped_bar_chart",
    "description": "ESG impact (Addressed vs Unrealized) — summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "ESG impact",
      "traits": [
        "bar",
        "summary_list",
        "multi_col"
      ],
      "series": [
        "Addressed",
        "Unrealized"
      ]
    }
  },
  {
    "id": "chart-tooltip-01",
    "name": "Chart Tooltip 1",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 1 (Running)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "subtext": "Oct 2024",
      "traits": [
        "bar"
      ],
      "series": [
        "Running"
      ]
    }
  },
  {
    "id": "chart-tooltip-02",
    "name": "Chart Tooltip 2",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 2 (Running)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "subtext": "Oct 2024",
      "traits": [
        "bar"
      ],
      "series": [
        "Running"
      ]
    }
  },
  {
    "id": "chart-tooltip-03",
    "name": "Chart Tooltip 3",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 3 (Running)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "Running"
      ]
    }
  },
  {
    "id": "chart-tooltip-04",
    "name": "Chart Tooltip 4",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 4 (completed vs in progress vs on hold)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "completed",
        "in progress",
        "on hold"
      ]
    }
  },
  {
    "id": "chart-tooltip-05",
    "name": "Chart Tooltip 5",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 5 (completed vs in progress)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "completed",
        "in progress"
      ]
    }
  },
  {
    "id": "chart-tooltip-06",
    "name": "Chart Tooltip 6",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 6 (sales) — prior-period delta",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat"
      ],
      "series": [
        "sales"
      ]
    }
  },
  {
    "id": "chart-tooltip-07",
    "name": "Chart Tooltip 7",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 7 (sales) — prior-period delta",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat"
      ],
      "series": [
        "sales"
      ]
    }
  },
  {
    "id": "chart-tooltip-08",
    "name": "Chart Tooltip 8",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 8 (completed vs in progress vs on hold) — ProgressCircle",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_circle",
        "bar"
      ],
      "series": [
        "completed",
        "in progress",
        "on hold"
      ]
    }
  },
  {
    "id": "chart-tooltip-09",
    "name": "Chart Tooltip 9",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 9 (Revenue vs Profit)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "Revenue",
        "Profit"
      ]
    }
  },
  {
    "id": "chart-tooltip-10",
    "name": "Chart Tooltip 10",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Effort (bpm) — ProgressCircle",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "heading": "Effort",
      "traits": [
        "progress_circle",
        "bar"
      ],
      "series": [
        "bpm"
      ]
    }
  },
  {
    "id": "chart-tooltip-11",
    "name": "Chart Tooltip 11",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 11 (Running) — prior-period delta",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat"
      ],
      "series": [
        "Running"
      ]
    }
  },
  {
    "id": "chart-tooltip-12",
    "name": "Chart Tooltip 12",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 12 (Running) — prior-period delta",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat"
      ],
      "series": [
        "Running"
      ]
    }
  },
  {
    "id": "chart-tooltip-13",
    "name": "Chart Tooltip 13",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 13 (Running)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "Running"
      ]
    }
  },
  {
    "id": "chart-tooltip-14",
    "name": "Chart Tooltip 14",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 14 (Running vs Cycling)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "Running",
        "Cycling"
      ]
    }
  },
  {
    "id": "chart-tooltip-15",
    "name": "Chart Tooltip 15",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 15 (Running vs Cycling)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "Running",
        "Cycling"
      ]
    }
  },
  {
    "id": "chart-tooltip-16",
    "name": "Chart Tooltip 16",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 16 (Revenue) — prior-period delta",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "prev_stat"
      ],
      "series": [
        "Revenue"
      ]
    }
  },
  {
    "id": "chart-tooltip-17",
    "name": "Chart Tooltip 17",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 17 (Revenue) — ProgressCircle",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "progress_circle",
        "bar"
      ],
      "series": [
        "Revenue"
      ]
    }
  },
  {
    "id": "chart-tooltip-18",
    "name": "Chart Tooltip 18",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 18 (Europe, Asia, North America) — CategoryBar, summary breakdown",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "category_bar",
        "bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "400"
        },
        {
          "label": "Asia",
          "value": "500"
        },
        {
          "label": "North America",
          "value": "768"
        }
      ],
      "series": [
        "sales"
      ]
    }
  },
  {
    "id": "chart-tooltip-19",
    "name": "Chart Tooltip 19",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 19 (Europe, Asia, North America) — summary breakdown",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "donut",
        "summary_list"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "400",
          "delta": "23.9%"
        },
        {
          "label": "Asia",
          "value": "500",
          "delta": "29.9%"
        },
        {
          "label": "North America",
          "value": "768",
          "delta": "46.1%"
        }
      ],
      "series": [
        "sales"
      ]
    }
  },
  {
    "id": "chart-tooltip-20",
    "name": "Chart Tooltip 20",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 20 (Europe, Asia, North America) — summary breakdown",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar",
        "donut",
        "summary_list"
      ],
      "items": [
        {
          "label": "Europe",
          "value": "400",
          "delta": "23.9%"
        },
        {
          "label": "Asia",
          "value": "500",
          "delta": "29.9%"
        },
        {
          "label": "North America",
          "value": "768",
          "delta": "46.1%"
        }
      ],
      "series": [
        "sales"
      ]
    }
  },
  {
    "id": "chart-tooltip-21",
    "name": "Chart Tooltip 21",
    "categoryId": "chart-tooltips",
    "categoryName": "Chart Tooltips",
    "prismCategory": "Monitoring",
    "previewBlockId": "chart_tooltip_showcase",
    "description": "Chart Tooltip 21 (completed vs in progress vs on hold)",
    "defaultW": 4,
    "defaultH": 4,
    "hasCharts": true,
    "variant": {
      "traits": [
        "bar"
      ],
      "series": [
        "completed",
        "in progress",
        "on hold"
      ]
    }
  },
  {
    "id": "billing-usage-01",
    "name": "Billing Usage 1",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Settings — tabs: Account details/Workspaces/Billing, action footer",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Settings",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "footer_link",
        "multi_col"
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ]
    }
  },
  {
    "id": "billing-usage-02",
    "name": "Billing Usage 2",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Settings (Dismiss) — tabs: Account details/Workspaces/Billing, badges, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Settings",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "badge",
        "summary_list"
      ],
      "items": [
        {
          "label": "Dismiss"
        }
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ]
    }
  },
  {
    "id": "billing-usage-03",
    "name": "Billing Usage 3",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Billing — tabs: Account details/Workspaces/Billing, ProgressBar",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Billing",
      "subtext": "Update your payment information or switch plans according to your needs",
      "traits": [
        "tabs",
        "progress_bar",
        "multi_col"
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ]
    }
  },
  {
    "id": "billing-usage-04",
    "name": "Billing Usage 4",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General (Team Seats, Query Caching (4 GB)) — tabs: Account details/Users/Billing, embedded table",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "table"
      ],
      "items": [
        {
          "label": "Team Seats",
          "value": "$40"
        },
        {
          "label": "Query Caching (4 GB)",
          "value": "$25"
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
    }
  },
  {
    "id": "billing-usage-05",
    "name": "Billing Usage 5",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General (Starter plan, Storage used, Users) — tabs: Account details/Settings/Billing, ProgressBar, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "progress_bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "Starter plan",
          "value": "$90.00"
        },
        {
          "label": "Storage used",
          "value": "$0.00"
        },
        {
          "label": "Users",
          "value": "$0.00"
        },
        {
          "label": "Query super caching (EU-Central 1)",
          "value": "$120.00"
        }
      ],
      "tabs": [
        "Account details",
        "Settings",
        "Billing"
      ]
    }
  },
  {
    "id": "billing-usage-06",
    "name": "Billing Usage 6",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General (Spend management enabled, Spend management disabled, Set amount ($)) — tabs: Account details/Settings/Billing, ProgressCircle, P...",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Spend management enabled"
        },
        {
          "label": "Spend management disabled"
        },
        {
          "label": "Set amount ($)"
        },
        {
          "label": "Update"
        }
      ],
      "tabs": [
        "Account details",
        "Settings",
        "Billing"
      ]
    }
  },
  {
    "id": "billing-usage-07",
    "name": "Billing Usage 7",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "General (Team seats, Storage, Requests) — ProgressCircle, toggle switch, action footer",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Team seats",
          "value": "$25"
        },
        {
          "label": "Storage",
          "value": "$120"
        },
        {
          "label": "Requests",
          "value": "$135"
        }
      ]
    }
  },
  {
    "id": "billing-usage-08",
    "name": "Billing Usage 8",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Plan configurator [Product, Charge] — slider, embedded table",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan configurator",
      "subtext": "Customize your plan with flexible options to meet your needs",
      "traits": [
        "slider",
        "table"
      ],
      "columns": [
        "Product",
        "Charge"
      ]
    }
  },
  {
    "id": "billing-usage-09",
    "name": "Billing Usage 9",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Create a new compute cluster (Ohio (us-east-2), N. Virginia (us-east-1), Oregon (us-west-2)) — filter select, slider",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Ohio (us-east-2)",
          "value": "us-east-2"
        },
        {
          "label": "N. Virginia (us-east-1)",
          "value": "us-east-1"
        },
        {
          "label": "Oregon (us-west-2)",
          "value": "us-west-2"
        },
        {
          "label": "Frankfurt (eu-central-1)",
          "value": "eu-central-1"
        }
      ]
    }
  },
  {
    "id": "billing-usage-10",
    "name": "Billing Usage 10",
    "categoryId": "billing-usage",
    "categoryName": "Billing & Usage",
    "prismCategory": "Tables",
    "previewBlockId": "billing_usage_meter",
    "description": "Create a partition (System, Data) — badges, slider",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create a partition",
      "subtext": "Create databases and stores that you can connect to your team's",
      "traits": [
        "input",
        "slider",
        "badge"
      ],
      "items": [
        {
          "label": "System",
          "value": "30"
        },
        {
          "label": "Data",
          "value": "70"
        }
      ]
    }
  },
  {
    "id": "form-layout-01",
    "name": "Form Layout 1",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Register to workspace (Address, City, State)",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Register to workspace",
      "subtext": "Take a few moments to register for your company's workspace",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Address"
        },
        {
          "label": "City"
        },
        {
          "label": "State"
        },
        {
          "label": "Postal code"
        }
      ]
    }
  },
  {
    "id": "form-layout-02",
    "name": "Form Layout 2",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Personal information (First name, Last name, Email) — filter select",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "First name"
        },
        {
          "label": "Last name"
        },
        {
          "label": "Email"
        },
        {
          "label": "Birth year"
        }
      ]
    }
  },
  {
    "id": "form-layout-03",
    "name": "Form Layout 3",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Personal information (First name, Last name, Email) — filter select, row checkboxes, summary breakdown",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "First name"
        },
        {
          "label": "Last name"
        },
        {
          "label": "Email"
        },
        {
          "label": "Birth year"
        }
      ]
    }
  },
  {
    "id": "form-layout-04",
    "name": "Form Layout 4",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Apply for early access (Starter, Premium, Enterprise) — filter select",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Starter",
          "value": "Free"
        },
        {
          "label": "Premium",
          "value": "$900/month²"
        },
        {
          "label": "Enterprise",
          "value": "Custom"
        }
      ]
    }
  },
  {
    "id": "form-layout-05",
    "name": "Form Layout 5",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Apply for early access (Starter, Premium, Enterprise) — filter select, summary breakdown",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Starter",
          "value": "Free"
        },
        {
          "label": "Premium",
          "value": "$900/month²"
        },
        {
          "label": "Enterprise",
          "value": "Custom"
        }
      ]
    }
  },
  {
    "id": "form-layout-06",
    "name": "Form Layout 6",
    "categoryId": "form-layouts",
    "categoryName": "Form Layouts",
    "prismCategory": "Controls",
    "previewBlockId": "form_layouts_preview",
    "description": "Create new workspace (recommended, Organization, Acme, Inc.) — badges, filter select, summary breakdown",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "recommended"
        },
        {
          "label": "Organization"
        },
        {
          "label": "Acme, Inc."
        },
        {
          "label": "Hero Labs"
        }
      ]
    }
  },
  {
    "id": "account-and-user-management-01",
    "name": "Account and User Management 1",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Settings (Update email address, Update email, Current password) — tabs: Account details/Workspaces/Billing",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Settings",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "input"
      ],
      "items": [
        {
          "label": "Update email address"
        },
        {
          "label": "Update email"
        },
        {
          "label": "Current password"
        },
        {
          "label": "New password"
        }
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Billing"
      ]
    }
  },
  {
    "id": "account-and-user-management-02",
    "name": "Account and User Management 2",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Enable test mode, Save settings) — tabs: Account details/Workspaces/Details, toggle switch, action footer",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "switch",
        "footer_link"
      ],
      "items": [
        {
          "label": "Enable test mode"
        },
        {
          "label": "Save settings"
        }
      ],
      "tabs": [
        "Account details",
        "Workspaces",
        "Details"
      ]
    }
  },
  {
    "id": "account-and-user-management-03",
    "name": "Account and User Management 3",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Upgrade plan) — tabs: Account details/Users/Add-Ons, toggle switch, inline callout",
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
        "callout"
      ],
      "items": [
        {
          "label": "Upgrade plan"
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Add-Ons"
      ]
    }
  },
  {
    "id": "account-and-user-management-04",
    "name": "Account and User Management 4",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Upgrade plan) — tabs: Account details/Users/Add-Ons, toggle switch, inline callout (Layout #04)",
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
        "callout"
      ],
      "items": [
        {
          "label": "Upgrade plan"
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Add-Ons"
      ]
    }
  },
  {
    "id": "account-and-user-management-05",
    "name": "Account and User Management 5",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Name, Default model, Training cycle) — tabs: Account details/Settings/Billing, badges, filter select",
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
        "badge"
      ],
      "items": [
        {
          "label": "Name"
        },
        {
          "label": "Default model"
        },
        {
          "label": "Training cycle"
        },
        {
          "label": "Every 24 hours"
        }
      ],
      "tabs": [
        "Account details",
        "Settings",
        "Billing"
      ]
    }
  },
  {
    "id": "account-and-user-management-06",
    "name": "Account and User Management 6",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Alissia Stone, Emma Bern, Aaron Wave) — tabs: Account details/Users/Billing, embedded table",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "table"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "delta": "Admin"
        },
        {
          "label": "Emma Bern",
          "delta": "Guest"
        },
        {
          "label": "Aaron Wave",
          "delta": "Guest"
        },
        {
          "label": "Thomas Palstein",
          "delta": "Member"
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
        ""
      ]
    }
  },
  {
    "id": "account-and-user-management-07",
    "name": "Account and User Management 7",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Alissia Stone, Emma Bern, Aaron Wave) — tabs: Account details/Users/Billing, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "General",
      "subtext": "Manage your personal details, workspace governance and notifications.",
      "traits": [
        "tabs",
        "summary_list"
      ],
      "items": [
        {
          "label": "Alissia Stone"
        },
        {
          "label": "Emma Bern"
        },
        {
          "label": "Aaron Wave"
        },
        {
          "label": "Thomas Palstein"
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ]
    }
  },
  {
    "id": "account-and-user-management-08",
    "name": "Account and User Management 8",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Alissia Stone, Emma Bern, Aaron Wave) — tabs: Existing users/Pending invitations, filter select, action footer",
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
        "footer_link"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "delta": "Admin"
        },
        {
          "label": "Emma Bern",
          "delta": "Guest"
        },
        {
          "label": "Aaron Wave",
          "delta": "Guest"
        },
        {
          "label": "Thomas Palstein",
          "delta": "Member"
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
        "",
        "Member"
      ]
    }
  },
  {
    "id": "account-and-user-management-09",
    "name": "Account and User Management 9",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Alissia Stone, Emma Bern, Aaron Wave) — tabs: Account details/Users/Billing, filter select, action footer",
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
        "footer_link"
      ],
      "items": [
        {
          "label": "Alissia Stone",
          "delta": "Admin"
        },
        {
          "label": "Emma Bern",
          "delta": "Guest"
        },
        {
          "label": "Aaron Wave",
          "delta": "Guest"
        },
        {
          "label": "Thomas Palstein",
          "delta": "Member"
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
        ""
      ]
    }
  },
  {
    "id": "account-and-user-management-10",
    "name": "Account and User Management 10",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Create workspace (max@company.com, john@company.com, emma@company.com) — summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create workspace",
      "subtext": "Workspaces are shared environments where teams can connect to data",
      "traits": [
        "input",
        "summary_list"
      ],
      "items": [
        {
          "label": "max@company.com"
        },
        {
          "label": "john@company.com"
        },
        {
          "label": "emma@company.com"
        }
      ]
    }
  },
  {
    "id": "account-and-user-management-11",
    "name": "Account and User Management 11",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Account details (First name, Last name, Email) — row checkboxes",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Account details",
      "subtext": "Update personal information used for account management and billing.",
      "traits": [
        "input",
        "checkbox"
      ],
      "items": [
        {
          "label": "First name"
        },
        {
          "label": "Last name"
        },
        {
          "label": "Email"
        },
        {
          "label": "Address"
        }
      ]
    }
  },
  {
    "id": "account-and-user-management-12",
    "name": "Account and User Management 12",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Invite members (Max Miller, Lena Wave, Emma Ross) — badges, filter select, summary breakdown",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "Max Miller",
          "delta": "member"
        },
        {
          "label": "Lena Wave",
          "delta": "member"
        },
        {
          "label": "Emma Ross",
          "delta": "member"
        },
        {
          "label": "Tom Crown"
        }
      ]
    }
  },
  {
    "id": "account-and-user-management-13",
    "name": "Account and User Management 13",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "General (Lena Stone, John Miller, Emma Crombie) — tabs: Account details/Users/Billing, filter select, summary breakdown",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Lena Stone"
        },
        {
          "label": "John Miller"
        },
        {
          "label": "Emma Crombie"
        },
        {
          "label": "Sarah Johnson"
        }
      ],
      "tabs": [
        "Account details",
        "Users",
        "Billing"
      ]
    }
  },
  {
    "id": "account-and-user-management-14",
    "name": "Account and User Management 14",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Users (Emma Stone, Alissia McCalister, Emily Luisa Bernacle) — filter select, summary breakdown",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Users",
      "subtext": "Workspace administrators can add, manage, and remove users.",
      "traits": [
        "select",
        "summary_list"
      ],
      "items": [
        {
          "label": "Emma Stone",
          "delta": "viewer"
        },
        {
          "label": "Alissia McCalister",
          "delta": "viewer"
        },
        {
          "label": "Emily Luisa Bernacle",
          "delta": "member"
        },
        {
          "label": "Aaron Wave",
          "delta": "contributor"
        }
      ]
    }
  },
  {
    "id": "account-and-user-management-15",
    "name": "Account and User Management 15",
    "categoryId": "account-and-user-management",
    "categoryName": "Account and User Management",
    "prismCategory": "Controls",
    "previewBlockId": "account_access_card",
    "description": "Account and User Management 15 (policy_overview.xlsx, employee_guidelines.xlsx, compliance_checklist.xlsx)",
    "defaultW": 6,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "traits": [
        "accordion",
        "multi_col"
      ],
      "items": [
        {
          "label": "policy_overview.xlsx",
          "delta": "OK"
        },
        {
          "label": "employee_guidelines.xlsx",
          "delta": "Needs update"
        },
        {
          "label": "compliance_checklist.xlsx",
          "delta": "In audit"
        },
        {
          "label": "certification_records.xlsx",
          "delta": "OK"
        }
      ]
    }
  },
  {
    "id": "area-chart-01",
    "name": "Area Chart 1",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Follower metrics (Organic, Sponsored) — summary breakdown",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Follower metrics",
      "traits": [
        "area",
        "summary_list"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "3273"
        },
        {
          "label": "Sponsored",
          "value": "120"
        }
      ],
      "series": [
        "Organic",
        "Sponsored"
      ]
    }
  },
  {
    "id": "area-chart-02",
    "name": "Area Chart 2",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Follower metrics (Organic, Sponsored) — badges, inline callout, summary breakdown",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "3273"
        },
        {
          "label": "Sponsored",
          "value": "120"
        }
      ],
      "series": [
        "Organic",
        "Sponsored"
      ]
    }
  },
  {
    "id": "area-chart-03",
    "name": "Area Chart 3",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Follower metrics (Organic, Sponsored) — badges, inline callout, summary breakdown (Layout #03)",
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
        "summary_list"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "3273"
        },
        {
          "label": "Sponsored",
          "value": "120"
        }
      ],
      "series": [
        "Organic",
        "Sponsored"
      ]
    }
  },
  {
    "id": "area-chart-04",
    "name": "Area Chart 4",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "revenue_area_card",
    "description": "Active subscriptions (cumulative) (Users) — badges, inline callout",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Active subscriptions (cumulative)",
      "traits": [
        "area",
        "badge",
        "callout"
      ],
      "series": [
        "Users"
      ]
    }
  },
  {
    "id": "area-chart-05",
    "name": "Area Chart 5",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Area Chart 5 (Balance) — badges, action footer",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "traits": [
        "area",
        "badge",
        "footer_link"
      ],
      "series": [
        "Balance"
      ]
    }
  },
  {
    "id": "area-chart-06",
    "name": "Area Chart 6",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Revenue (This year, Last year) — summary breakdown",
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
          "value": "277760"
        },
        {
          "label": "Last year",
          "value": "120420"
        }
      ],
      "series": [
        "This year",
        "Last year"
      ]
    }
  },
  {
    "id": "area-chart-07",
    "name": "Area Chart 7",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Area Chart 7 (revenue) — prior-period delta, hover tooltip sync",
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
      ]
    }
  },
  {
    "id": "area-chart-08",
    "name": "Area Chart 8",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Sales alerts (New customer closed, Contract renewed, Diamond customer lost) — tabs: /Europe/Asia, badges",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Sales alerts",
      "subtext": "Check recent activities of won and lost deals in your regions",
      "traits": [
        "tabs",
        "area",
        "badge"
      ],
      "items": [
        {
          "label": "New customer closed"
        },
        {
          "label": "Contract renewed"
        },
        {
          "label": "Diamond customer lost"
        },
        {
          "label": "Strong competition activity"
        }
      ],
      "tabs": [
        "Europe",
        "Asia"
      ],
      "series": [
        "Sales"
      ]
    }
  },
  {
    "id": "area-chart-09",
    "name": "Area Chart 9",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Revenue (Direct Online-Shops, Wholesale, Offline Stores) — tabs: /By Channel/By Product, summary breakdown",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Revenue",
      "traits": [
        "tabs",
        "area",
        "summary_list"
      ],
      "items": [
        {
          "label": "Direct Online-Shops",
          "value": "$460.2K",
          "delta": "Flagship",
          "positive": true
        },
        {
          "label": "Wholesale",
          "value": "$237.3K",
          "delta": "In-Store",
          "positive": false
        },
        {
          "label": "Offline Stores",
          "value": "$118.2K",
          "delta": "In-Store",
          "positive": true
        },
        {
          "label": "OLED Monitor 29\"",
          "value": "$360.1K",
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
    }
  },
  {
    "id": "area-chart-10",
    "name": "Area Chart 10",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring (Successful requests vs Errors) — summary breakdown",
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
      ]
    }
  },
  {
    "id": "area-chart-11",
    "name": "Area Chart 11",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring (Successful requests vs Errors) — summary breakdown (Layout #11)",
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
      ]
    }
  },
  {
    "id": "area-chart-12",
    "name": "Area Chart 12",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring (1w, 2w, 4w) — tabs: /1w/2w, summary breakdown",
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
          "label": "1w"
        },
        {
          "label": "2w"
        },
        {
          "label": "4w"
        },
        {
          "label": "All"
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
    }
  },
  {
    "id": "area-chart-13",
    "name": "Area Chart 13",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring (Successful requests, Errors, Mean time to resolve) — tabs: /API requests/Successful requests, summary breakdown",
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
          "value": "23,450"
        },
        {
          "label": "Errors",
          "value": "1,397"
        },
        {
          "label": "Mean time to resolve",
          "value": "47min 44s"
        },
        {
          "label": "Mean time to detect",
          "value": "31min 8s"
        }
      ],
      "tabs": [
        "API requests",
        "Successful requests",
        "Errors"
      ]
    }
  },
  {
    "id": "area-chart-14",
    "name": "Area Chart 14",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Monitoring (Successful requests, Errors, Mean time to resolve) — tabs: /API requests/Successful requests, summary breakdown (Layout #14)",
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
          "value": "23,450"
        },
        {
          "label": "Errors",
          "value": "1,397"
        },
        {
          "label": "Mean time to resolve",
          "value": "47min 44s"
        },
        {
          "label": "Mean time to detect",
          "value": "31min 8s"
        }
      ],
      "tabs": [
        "API requests",
        "Successful requests",
        "Errors"
      ]
    }
  },
  {
    "id": "area-chart-15",
    "name": "Area Chart 15",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Actual costs vs. potential costs (Actual costs vs Potential costs) — summary breakdown, left accent stripe",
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
      ]
    }
  },
  {
    "id": "area-chart-16",
    "name": "Area Chart 16",
    "categoryId": "area-charts",
    "categoryName": "Area Charts",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Assets under management (, ) — hover tooltip sync",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Assets under management",
      "traits": [
        "area",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "{xAxisLabel}"
        },
        {
          "label": "{yAxisLabel}"
        }
      ],
      "series": [
        "AUM"
      ]
    }
  },
  {
    "id": "pricing-section-01",
    "name": "Pricing Section 1",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Unlock all features (Invite unlimited members, Create unlimited workspaces, 90 days of history) — inline callout, summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Unlock all features",
      "subtext": "Get the full potential of your data with our enhanced features that",
      "traits": [
        "callout",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Invite unlimited members"
        },
        {
          "label": "Create unlimited workspaces"
        },
        {
          "label": "90 days of history"
        },
        {
          "label": "24/7 priority support"
        }
      ]
    }
  },
  {
    "id": "pricing-section-02",
    "name": "Pricing Section 2",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier — badges, inline callout, summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "traits": [
        "badge",
        "callout",
        "summary_list",
        "multi_col"
      ]
    }
  },
  {
    "id": "pricing-section-03",
    "name": "Pricing Section 3",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Unlock all features (Billed annually, Billed monthly, Invite unlimited members) — badges, summary breakdown",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Billed annually",
          "value": "$29"
        },
        {
          "label": "Billed monthly",
          "value": "$39"
        },
        {
          "label": "Invite unlimited members"
        },
        {
          "label": "Create unlimited workspaces"
        }
      ]
    }
  },
  {
    "id": "pricing-section-04",
    "name": "Pricing Section 4",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier (Hobby, Growth, Enterprise) — summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "subtext": "Flexible workspace plan details",
      "traits": [
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Hobby",
          "value": "$0"
        },
        {
          "label": "Growth",
          "value": "$50"
        },
        {
          "label": "Enterprise",
          "value": "Custom"
        }
      ]
    }
  },
  {
    "id": "pricing-section-05",
    "name": "Pricing Section 5",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier (Monthly, Annually, Free) — badges, summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "subtext": "Flexible workspace plan details",
      "traits": [
        "badge",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly",
          "value": "monthly"
        },
        {
          "label": "Annually",
          "value": "annually"
        },
        {
          "label": "Free",
          "value": "$0"
        },
        {
          "label": "Enterprise",
          "value": "Custom"
        }
      ]
    }
  },
  {
    "id": "pricing-section-06",
    "name": "Pricing Section 6",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Plan tier — summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan tier",
      "subtext": "Flexible workspace plan details",
      "traits": [
        "summary_list",
        "multi_col"
      ]
    }
  },
  {
    "id": "pricing-section-07",
    "name": "Pricing Section 7",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Our plans scale with you (Monthly, Yearly (-20%)) — toggle switch, summary breakdown",
    "defaultW": 8,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Our plans scale with you",
      "subtext": "Plans that empower you and your team to ship without friction. Our",
      "traits": [
        "switch",
        "summary_list",
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly"
        },
        {
          "label": "Yearly (-20%)"
        }
      ]
    }
  },
  {
    "id": "pricing-section-08",
    "name": "Pricing Section 8",
    "categoryId": "pricing-sections",
    "categoryName": "Pricing Sections",
    "prismCategory": "Layout",
    "previewBlockId": "pricing_tiers_card",
    "description": "Our plans scale with you (Monthly, Yearly (-20%)) — badges, toggle switch, summary breakdown",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Monthly"
        },
        {
          "label": "Yearly (-20%)"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-01",
    "name": "Onboarding Feed 1",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Hello, Maxime (Sign in with your account, Import data, Create your first report) — summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Hello, Maxime",
      "subtext": "Let's set up your first data workspace",
      "traits": [
        "summary_list"
      ],
      "items": [
        {
          "label": "Sign in with your account",
          "delta": "done"
        },
        {
          "label": "Import data",
          "delta": "in progress"
        },
        {
          "label": "Create your first report",
          "delta": "open"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-02",
    "name": "Onboarding Feed 2",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Getting started (Set up your organization, Connect to data source, Create metrics)",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Getting started",
      "subtext": "Follow the steps to set up your workspace. This allows you to create",
      "traits": [],
      "items": [
        {
          "label": "Set up your organization",
          "delta": "complete"
        },
        {
          "label": "Connect to data source",
          "delta": "open"
        },
        {
          "label": "Create metrics",
          "delta": "open"
        },
        {
          "label": "Create report",
          "delta": "open"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-03",
    "name": "Onboarding Feed 3",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_bar_quota",
    "description": "Getting started (Set up your organization, Connect to data source, Create metrics) — ProgressBar, summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Getting started",
      "subtext": "Follow the steps to set up your workspace. This allows you to create",
      "traits": [
        "progress_bar",
        "summary_list"
      ],
      "items": [
        {
          "label": "Set up your organization",
          "delta": "complete"
        },
        {
          "label": "Connect to data source",
          "delta": "open"
        },
        {
          "label": "Create metrics",
          "delta": "open"
        },
        {
          "label": "Create report",
          "delta": "open"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-04",
    "name": "Onboarding Feed 4",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Getting started (Sign up and create workspace, Connect to data source, Create metrics) — badges",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Getting started",
      "subtext": "Follow the steps to set up your workspace",
      "traits": [
        "accordion",
        "badge"
      ],
      "items": [
        {
          "label": "Sign up and create workspace",
          "delta": "complete"
        },
        {
          "label": "Connect to data source",
          "delta": "current"
        },
        {
          "label": "Create metrics",
          "delta": "upcoming"
        },
        {
          "label": "Create report",
          "delta": "upcoming"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-05",
    "name": "Onboarding Feed 5",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace history (Adam W., Peter H., George S.) — summary breakdown",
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
          "label": "Adam W."
        },
        {
          "label": "Peter H."
        },
        {
          "label": "George S."
        },
        {
          "label": "Admin Workspace"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-06",
    "name": "Onboarding Feed 6",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace setup (Created Workspace, Connected database, Add payment method) — summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace setup",
      "traits": [
        "summary_list"
      ],
      "items": [
        {
          "label": "Created Workspace",
          "delta": "done"
        },
        {
          "label": "Connected database",
          "delta": "done"
        },
        {
          "label": "Add payment method",
          "delta": "done"
        },
        {
          "label": "Audit trails",
          "delta": "in progress"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-07",
    "name": "Onboarding Feed 7",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace setup (Created Workspace, Connected database, Add payment method) — tabs: Updates/Details, badges, summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace setup",
      "traits": [
        "tabs",
        "badge",
        "summary_list"
      ],
      "items": [
        {
          "label": "Created Workspace",
          "delta": "done"
        },
        {
          "label": "Connected database",
          "delta": "done"
        },
        {
          "label": "Add payment method",
          "delta": "done"
        },
        {
          "label": "Audit trails",
          "delta": "in progress"
        }
      ],
      "tabs": [
        "Updates",
        "Details"
      ]
    }
  },
  {
    "id": "onboarding-feed-08",
    "name": "Onboarding Feed 8",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Workspace setup (Created Workspace, Connected database, Add payment method) — tabs: Updates/Details, badges, summary breakdown (Layout #08)",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Workspace setup",
      "subtext": "Mike Miller",
      "traits": [
        "tabs",
        "badge",
        "summary_list"
      ],
      "items": [
        {
          "label": "Created Workspace",
          "delta": "done"
        },
        {
          "label": "Connected database",
          "delta": "done"
        },
        {
          "label": "Add payment method",
          "delta": "done"
        },
        {
          "label": "Audit trails",
          "delta": "in progress"
        }
      ],
      "tabs": [
        "Updates",
        "Details"
      ]
    }
  },
  {
    "id": "onboarding-feed-09",
    "name": "Onboarding Feed 9",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "progress_bar_quota",
    "description": "Deploy Pipeline — ProgressBar, summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Deploy Pipeline",
      "subtext": "*]:h-1.5\" />",
      "traits": [
        "accordion",
        "progress_bar",
        "summary_list"
      ]
    }
  },
  {
    "id": "onboarding-feed-10",
    "name": "Onboarding Feed 10",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "How many employees does your company have? (2 – 5, 6 – 20, 21 – 100) — filter select",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "How many employees does your company have?",
      "subtext": "This will help us customize the experience to you.",
      "traits": [
        "select",
        "radio"
      ],
      "items": [
        {
          "label": "2 – 5",
          "value": "2-5"
        },
        {
          "label": "6 – 20",
          "value": "6-20"
        },
        {
          "label": "21 – 100",
          "value": "21-100"
        },
        {
          "label": "101 – 500",
          "value": "101-500"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-11",
    "name": "Onboarding Feed 11",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Which products are you interested in? (User Analytics, Event Tracking, A/B Testing) — badges, filter select, row checkboxes",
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
        "status_pill"
      ],
      "items": [
        {
          "label": "User Analytics"
        },
        {
          "label": "Event Tracking"
        },
        {
          "label": "A/B Testing"
        },
        {
          "label": "User Journeys"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-12",
    "name": "Onboarding Feed 12",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Select your preferred layout (Table, Grid, List) — filter select, embedded table",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Select your preferred layout",
      "subtext": "This will help us customize the experience for you.",
      "traits": [
        "select",
        "radio",
        "table"
      ],
      "items": [
        {
          "label": "Table",
          "value": "table"
        },
        {
          "label": "Grid",
          "value": "grid"
        },
        {
          "label": "List",
          "value": "list"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-13",
    "name": "Onboarding Feed 13",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Welcome to Fragment, your single platform to get answers and make (Portals, BuildingBlocks, InterLock) — badges, summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to Fragment, your single platform to get answers and make",
      "subtext": "To get the best experience, we recommend setting up at least one",
      "traits": [
        "badge",
        "summary_list"
      ],
      "items": [
        {
          "label": "Portals",
          "delta": "complete"
        },
        {
          "label": "BuildingBlocks",
          "delta": "connecting"
        },
        {
          "label": "InterLock",
          "delta": "open"
        },
        {
          "label": "Chromatools",
          "delta": "open"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-14",
    "name": "Onboarding Feed 14",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Create a new contract (Fixed rate, Pay as you go, Milestone) — toggle switch",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Fixed rate",
          "value": "fixed-rate"
        },
        {
          "label": "Pay as you go",
          "value": "pay-as-you-go"
        },
        {
          "label": "Milestone",
          "value": "milestone"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-15",
    "name": "Onboarding Feed 15",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Welcome to Fragment (Software engineer, Executive, Project manager) — filter select",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to Fragment",
      "subtext": "Your answers will help us tailor the onboarding just for you",
      "traits": [
        "select",
        "input",
        "radio"
      ],
      "items": [
        {
          "label": "Software engineer",
          "value": "software-engineer"
        },
        {
          "label": "Executive",
          "value": "executive"
        },
        {
          "label": "Project manager",
          "value": "project-manager"
        },
        {
          "label": "Sales role",
          "value": "sales-role"
        }
      ]
    }
  },
  {
    "id": "onboarding-feed-16",
    "name": "Onboarding Feed 16",
    "categoryId": "onboarding-feed",
    "categoryName": "Onboarding & Feed",
    "prismCategory": "Narrative",
    "previewBlockId": "onboarding_feed",
    "description": "Welcome to Fragment (Software engineer, Executive, Project manager) — filter select (Layout #16)",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Welcome to Fragment",
      "subtext": "Your answers will help us tailor the onboarding just for you",
      "traits": [
        "select",
        "input",
        "radio"
      ],
      "items": [
        {
          "label": "Software engineer",
          "value": "software-engineer"
        },
        {
          "label": "Executive",
          "value": "executive"
        },
        {
          "label": "Project manager",
          "value": "project-manager"
        },
        {
          "label": "Sales role",
          "value": "sales-role"
        }
      ]
    }
  },
  {
    "id": "feature-section-01",
    "name": "Feature Section 1",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Architected for speed and reliability (Bandwith increase, Better storage efficiency, Rows ingested / second) — badges",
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
          "value": "+162%"
        },
        {
          "label": "Better storage efficiency",
          "value": "2-3x"
        },
        {
          "label": "Rows ingested / second",
          "value": "Up to 9M"
        }
      ]
    }
  },
  {
    "id": "feature-section-02",
    "name": "Feature Section 2",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Feature Section 2 (Use Database with your stack, Try plug & play options, Explore pre-built integrations)",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Use Database with your stack"
        },
        {
          "label": "Try plug & play options"
        },
        {
          "label": "Explore pre-built integrations"
        },
        {
          "label": "Security & privacy"
        }
      ]
    }
  },
  {
    "id": "feature-section-03",
    "name": "Feature Section 3",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Feature Section 3 (1. Prototype, 2. Present, 3. Iterate)",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "1. Prototype"
        },
        {
          "label": "2. Present"
        },
        {
          "label": "3. Iterate"
        },
        {
          "label": "4. Deploy"
        }
      ]
    }
  },
  {
    "id": "feature-section-04",
    "name": "Feature Section 4",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "What&rsquo;s in for you (Work in Zurich, Competitive salary & equity, Health, dental, vision)",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "What&rsquo;s in for you",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Work in Zurich"
        },
        {
          "label": "Competitive salary & equity"
        },
        {
          "label": "Health, dental, vision"
        },
        {
          "label": "Yearly off-sites"
        }
      ]
    }
  },
  {
    "id": "feature-section-05",
    "name": "Feature Section 5",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Insights made for everyone (SolarPanels vs Inverters) — CategoryBar",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Insights made for everyone",
      "traits": [
        "category_bar",
        "area"
      ],
      "series": [
        "SolarPanels",
        "Inverters"
      ]
    }
  },
  {
    "id": "feature-section-06",
    "name": "Feature Section 6",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Revolutionize your customer service",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Revolutionize your customer service",
      "subtext": "Harness the power of AI to provide 24/7 support, reduce response",
      "traits": [
        "multi_col"
      ]
    }
  },
  {
    "id": "feature-section-07",
    "name": "Feature Section 7",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "The global (Global Clusters, Serverless Triggers, Monitoring & Alerts)",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "The global",
      "traits": [
        "multi_col"
      ],
      "items": [
        {
          "label": "Global Clusters"
        },
        {
          "label": "Serverless Triggers"
        },
        {
          "label": "Monitoring & Alerts"
        }
      ]
    }
  },
  {
    "id": "feature-section-08",
    "name": "Feature Section 8",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "badges",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "traits": [
        "badge",
        "multi_col"
      ]
    }
  },
  {
    "id": "feature-section-09",
    "name": "Feature Section 9",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Scale Beyond",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Scale Beyond",
      "subtext": "Modern distributed database with automatic sharding, real-time",
      "traits": []
    }
  },
  {
    "id": "feature-section-10",
    "name": "Feature Section 10",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Database Performance Metrics (Users Database, Products Database, Orders Database) — left accent stripe, embedded table",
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
          "value": "21,349 rows",
          "positive": true
        },
        {
          "label": "Products Database",
          "value": "25,943 rows",
          "positive": true
        },
        {
          "label": "Orders Database",
          "value": "9,443 rows",
          "positive": false
        }
      ],
      "columns": [
        "Database",
        "Rows",
        "Capacity",
        "Storage",
        "Throughput"
      ]
    }
  },
  {
    "id": "feature-section-11",
    "name": "Feature Section 11",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "Monitoring & Control for Precision Agriculture",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "heading": "Monitoring & Control for Precision Agriculture",
      "traits": []
    }
  },
  {
    "id": "feature-section-12",
    "name": "Feature Section 12",
    "categoryId": "feature-sections",
    "categoryName": "Feature Sections",
    "prismCategory": "Layout",
    "previewBlockId": "feature_sections_preview",
    "description": "(Performance Monitoring, Resource Management, Data Analytics)",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": false,
    "variant": {
      "subtext": ", (_, i) => {",
      "traits": [],
      "items": [
        {
          "label": "Performance Monitoring"
        },
        {
          "label": "Resource Management"
        },
        {
          "label": "Data Analytics"
        },
        {
          "label": "System Integration"
        }
      ]
    }
  },
  {
    "id": "chart-composition-01",
    "name": "Chart Composition 1",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "compact_billing_table",
    "description": "Portfolio performance (ETF Shares Vital, Vitainvest Core, iShares Tech Growth) — left accent stripe, embedded table",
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
          "positive": true
        },
        {
          "label": "Vitainvest Core",
          "value": "$25,943.43",
          "positive": true
        },
        {
          "label": "iShares Tech Growth",
          "value": "$9,443.46",
          "positive": false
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
    }
  },
  {
    "id": "chart-composition-02",
    "name": "Chart Composition 2",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "category_bar",
    "description": "December 27, 2023 – January 3, 2024 (Open PRs, Merged PRs, Open Issues) — CategoryBar, filter select",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "December 27, 2023 – January 3, 2024",
      "traits": [
        "select",
        "category_bar",
        "bar",
        "multi_col"
      ],
      "items": [
        {
          "label": "Open PRs",
          "value": "4"
        },
        {
          "label": "Merged PRs",
          "value": "8"
        },
        {
          "label": "Open Issues",
          "value": "8"
        },
        {
          "label": "Closed Issues",
          "value": "92"
        }
      ],
      "series": [
        "contributions"
      ]
    }
  },
  {
    "id": "chart-composition-03",
    "name": "Chart Composition 3",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Capital [Date, Description, Account, Amount] — tabs: Venture Debt/Capital Guide, CategoryBar, summary breakdown",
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
        "multi_col"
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
      ]
    }
  },
  {
    "id": "chart-composition-04",
    "name": "Chart Composition 4",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Web analytics (Unique visitors, Page views) — tabbed view",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Web analytics",
      "subtext": "Analyze and understand your web traffic.",
      "traits": [
        "tabs",
        "area"
      ],
      "items": [
        {
          "label": "Unique visitors",
          "value": "216.8K"
        },
        {
          "label": "Page views",
          "value": "271K"
        }
      ]
    }
  },
  {
    "id": "chart-composition-05",
    "name": "Chart Composition 5",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Web analytics (Unique visitors, Page views) — tabbed view, filter select",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Web analytics",
      "subtext": "Analyze and understand your web traffic.",
      "traits": [
        "tabs",
        "select",
        "area"
      ],
      "items": [
        {
          "label": "Unique visitors",
          "value": "216.8K"
        },
        {
          "label": "Page views",
          "value": "271K"
        }
      ]
    }
  },
  {
    "id": "chart-composition-06",
    "name": "Chart Composition 6",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "ranked_bar_list",
    "description": "Web analytics (/components, /docs/getting-started/installation, /docs/visualizations/area-chart) — tabbed view, BarList",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "/components",
          "value": "19188"
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "17922"
        },
        {
          "label": "/docs/visualizations/area-chart",
          "value": "10067"
        },
        {
          "label": "/docs/visualizations/bar-chart",
          "value": "9067"
        }
      ]
    }
  },
  {
    "id": "chart-composition-07",
    "name": "Chart Composition 7",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "ranked_bar_list",
    "description": "Web analytics (/components, /docs/getting-started/installation, /docs/visualizations/area-chart) — tabbed view, BarList (Layout #07)",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "/components",
          "value": "19188"
        },
        {
          "label": "/docs/getting-started/installation",
          "value": "17922"
        },
        {
          "label": "/docs/visualizations/area-chart",
          "value": "10067"
        },
        {
          "label": "/docs/visualizations/bar-chart",
          "value": "9067"
        }
      ]
    }
  },
  {
    "id": "chart-composition-08",
    "name": "Chart Composition 8",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Enterprise (Actual, Forecasted, Last invoice) — badges",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Enterprise",
      "subtext": "User ID",
      "traits": [
        "bar",
        "badge"
      ],
      "items": [
        {
          "label": "Actual",
          "value": "$8,110.15"
        },
        {
          "label": "Forecasted",
          "value": "$10,230.25"
        },
        {
          "label": "Last invoice",
          "value": "Sept 20, 2024"
        }
      ],
      "series": [
        "GPU cluster",
        "Workspace usage"
      ]
    }
  },
  {
    "id": "chart-composition-09",
    "name": "Chart Composition 9",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Enterprise (Actual, Forecasted, Last invoice) — badges (Layout #09)",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Enterprise",
      "subtext": "User ID",
      "traits": [
        "bar",
        "badge"
      ],
      "items": [
        {
          "label": "Actual",
          "value": "$8,110.15"
        },
        {
          "label": "Forecasted",
          "value": "$10,230.25"
        },
        {
          "label": "Last invoice",
          "value": "Sept 20, 2024"
        }
      ],
      "series": [
        "GPU cluster",
        "Workspace usage"
      ]
    }
  },
  {
    "id": "chart-composition-10",
    "name": "Chart Composition 10",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "combo_bar_line_card",
    "description": "Selected period (Actual, Forecasted, Last invoice) — badges",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Selected period",
      "traits": [
        "bar",
        "badge"
      ],
      "items": [
        {
          "label": "Actual",
          "value": "$8,110.15"
        },
        {
          "label": "Forecasted",
          "value": "$10,230.25"
        },
        {
          "label": "Last invoice",
          "value": "Sept 20, 2024"
        }
      ],
      "series": [
        "GPU cluster",
        "Workspace usage"
      ]
    }
  },
  {
    "id": "chart-composition-11",
    "name": "Chart Composition 11",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "tremor.so (Currently up for, Last checked at, Incidents) — filter select",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "tremor.so",
      "traits": [
        "select",
        "area",
        "multi_col"
      ],
      "items": [
        {
          "label": "Currently up for",
          "value": "10 months 12 days"
        },
        {
          "label": "Last checked at",
          "value": "2 minutes ago"
        },
        {
          "label": "Incidents",
          "value": "0"
        }
      ],
      "series": [
        "Name lookup",
        "Connection",
        "TLS handshake",
        "Data transfer"
      ]
    }
  },
  {
    "id": "chart-composition-12",
    "name": "Chart Composition 12",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Overview (Avg. response time, Total incident length, MTTA) — filter select",
    "defaultW": 8,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Overview",
      "subtext": "Get insights into your incidents",
      "traits": [
        "select",
        "area",
        "multi_col"
      ],
      "items": [
        {
          "label": "Avg. response time",
          "value": "34s"
        },
        {
          "label": "Total incident length",
          "value": "1min 31s"
        },
        {
          "label": "MTTA",
          "value": "3min 29s"
        },
        {
          "label": "MTTR",
          "value": "5min 21s"
        }
      ],
      "series": [
        "Avg. response time",
        "Total incident length",
        "MTTR",
        "MTTA"
      ]
    }
  },
  {
    "id": "chart-composition-13",
    "name": "Chart Composition 13",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Reporting (Avg. response time, Total incident length, MTTA) — tabbed view",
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
          "value": "34s"
        },
        {
          "label": "Total incident length",
          "value": "1min 31s"
        },
        {
          "label": "MTTA",
          "value": "3min 29s"
        },
        {
          "label": "MTTR",
          "value": "5min 21s"
        }
      ]
    }
  },
  {
    "id": "chart-composition-14",
    "name": "Chart Composition 14",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "stacked_area_card",
    "description": "Reporting (Name lookup vs Connection) — CategoryBar, summary breakdown",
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
        "multi_col"
      ],
      "series": [
        "Name lookup",
        "Connection"
      ]
    }
  },
  {
    "id": "chart-composition-15",
    "name": "Chart Composition 15",
    "categoryId": "chart-compositions",
    "categoryName": "Chart Compositions",
    "prismCategory": "Charts",
    "previewBlockId": "spark_chart_grid",
    "description": "Cloud monitoring (Overall costs, Active workspaces, Active users) — SparkChart, action footer, embedded table",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "Overall costs",
          "value": "$15,091",
          "delta": "+1.23%",
          "positive": false
        },
        {
          "label": "Active workspaces",
          "value": "312",
          "delta": "+4.09%",
          "positive": true
        },
        {
          "label": "Active users",
          "value": "12.1K",
          "delta": "-4.21%",
          "positive": false
        },
        {
          "label": "Uptime",
          "value": "99.6%",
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
    }
  },
  {
    "id": "line-chart-01",
    "name": "Line Chart 1",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Units sold by channel (Organic, Sponsored, Affiliate) — summary breakdown",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Units sold by channel",
      "traits": [
        "line",
        "summary_list"
      ],
      "items": [
        {
          "label": "Organic",
          "value": "3273"
        },
        {
          "label": "Sponsored",
          "value": "120"
        },
        {
          "label": "Affiliate",
          "value": "866"
        }
      ],
      "series": [
        "Organic",
        "Sponsored",
        "Affiliate"
      ]
    }
  },
  {
    "id": "line-chart-02",
    "name": "Line Chart 2",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Amazon, Inc. (AMZN) (Open, High, Volume) — summary breakdown",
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
          "value": "$153.56"
        },
        {
          "label": "High",
          "value": "$154.78"
        },
        {
          "label": "Volume",
          "value": "$48,14M"
        },
        {
          "label": "Low",
          "value": "$179.12"
        }
      ],
      "series": [
        "price"
      ]
    }
  },
  {
    "id": "line-chart-03",
    "name": "Line Chart 3",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Revenue (Munich, Zurich, Vienna)",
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
          "value": "$460.2K",
          "delta": "Flagship",
          "positive": true
        },
        {
          "label": "Zurich",
          "value": "$237.3K",
          "delta": "In-Store",
          "positive": false
        },
        {
          "label": "Vienna",
          "value": "$118.2K",
          "delta": "In-Store",
          "positive": true
        }
      ],
      "series": [
        "Munich",
        "Zurich",
        "Vienna"
      ]
    }
  },
  {
    "id": "line-chart-04",
    "name": "Line Chart 4",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Line Chart 4 (, ) — hover tooltip sync",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "traits": [
        "line",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "{xAxisLabel}"
        },
        {
          "label": "{yAxisLabel}"
        }
      ],
      "series": [
        "lastMonth",
        "currentMonth"
      ]
    }
  },
  {
    "id": "line-chart-05",
    "name": "Line Chart 5",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Line Chart 5 (, ) — hover tooltip sync",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "traits": [
        "line",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "{xAxisLabel}"
        },
        {
          "label": "{yAxisLabel}"
        }
      ],
      "series": [
        "lastMonth",
        "currentMonth"
      ]
    }
  },
  {
    "id": "line-chart-06",
    "name": "Line Chart 6",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Portfolio performance (Portfolio value, Invested, Cashflow) — tabs: /Last 7d/Last 30d, summary breakdown",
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
          "value": "$37,081.89"
        },
        {
          "label": "Invested",
          "value": "$19,698.65"
        },
        {
          "label": "Cashflow",
          "value": "$20,033.74"
        },
        {
          "label": "Price gain",
          "value": "+$15,012.39",
          "positive": true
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
    }
  },
  {
    "id": "line-chart-07",
    "name": "Line Chart 7",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "ETF performance comparison (ETF Shares Vital, Vitainvest Core, iShares Tech Growth) — summary breakdown, left accent stripe",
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
          "value": "$17,349.30"
        },
        {
          "label": "Vitainvest Core",
          "value": "$10,943.40"
        },
        {
          "label": "iShares Tech Growth",
          "value": "$3,935.10"
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ]
    }
  },
  {
    "id": "line-chart-08",
    "name": "Line Chart 8",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "ETF performance comparison (ETF Shares Vital, Vitainvest Core, iShares Tech Growth) — summary breakdown, left accent stripe (Layout #08)",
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
          "value": "$17,349.30"
        },
        {
          "label": "Vitainvest Core",
          "value": "$10,943.40"
        },
        {
          "label": "iShares Tech Growth",
          "value": "$3,935.10"
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ]
    }
  },
  {
    "id": "line-chart-09",
    "name": "Line Chart 9",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "ETF performance comparison (Compare asset) — badges, date picker",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "ETF performance comparison",
      "subtext": "Filterbar",
      "traits": [
        "line",
        "badge",
        "date_picker"
      ],
      "items": [
        {
          "label": "Compare asset"
        }
      ],
      "series": [
        "ETF Shares Vital",
        "Vitainvest Core",
        "iShares Tech Growth"
      ]
    }
  },
  {
    "id": "line-chart-10",
    "name": "Line Chart 10",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Growth (MRR, Active subscribers, Net volume) — filter select",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Growth",
      "traits": [
        "select",
        "line",
        "multi_col"
      ],
      "items": [
        {
          "label": "MRR",
          "value": "$9.1K"
        },
        {
          "label": "Active subscribers",
          "value": "272"
        },
        {
          "label": "Net volume",
          "value": "$10.5K"
        },
        {
          "label": "Churned revenue",
          "value": "$0.8K"
        }
      ]
    }
  },
  {
    "id": "line-chart-11",
    "name": "Line Chart 11",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Growth (MRR, Active subscribers, Net volume) — badges",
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
          "value": "$9.1K",
          "delta": "+12.1%",
          "positive": true
        },
        {
          "label": "Active subscribers",
          "value": "272",
          "delta": "-4.2%",
          "positive": false
        },
        {
          "label": "Net volume",
          "value": "$10.5K",
          "delta": "+2.9%",
          "positive": true
        },
        {
          "label": "Churned revenue",
          "value": "$0.8K",
          "delta": "+5.3%",
          "positive": false
        }
      ]
    }
  },
  {
    "id": "line-chart-12",
    "name": "Line Chart 12",
    "categoryId": "line-charts",
    "categoryName": "Line Charts",
    "prismCategory": "Charts",
    "previewBlockId": "multi_line_chart",
    "description": "Request Overview (, ) — hover tooltip sync",
    "defaultW": 6,
    "defaultH": 5,
    "hasCharts": true,
    "variant": {
      "heading": "Request Overview",
      "traits": [
        "line",
        "interactive_tooltip"
      ],
      "items": [
        {
          "label": "{xAxisLabel}"
        },
        {
          "label": "{yAxisLabel}"
        }
      ],
      "series": [
        "Station Requests",
        "Tile Requests",
        "Isoline Requests"
      ]
    }
  },
  {
    "id": "dialog-01",
    "name": "Dialog 1",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Transfer ownership (Confirm password, Transfer ownership, Open Dialog)",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Transfer ownership",
      "subtext": "Are you sure you want to transfer the ownership of this workspace to",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Confirm password"
        },
        {
          "label": "Transfer ownership"
        },
        {
          "label": "Open Dialog"
        },
        {
          "label": "Password"
        }
      ]
    }
  },
  {
    "id": "dialog-02",
    "name": "Dialog 2",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Delete workspace (Confirm password, Delete workspace permanently, Open Dialog)",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Delete workspace",
      "subtext": "All workspace data will be permanently deleted. There is no coming",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Confirm password"
        },
        {
          "label": "Delete workspace permanently"
        },
        {
          "label": "Open Dialog"
        },
        {
          "label": "Password"
        }
      ]
    }
  },
  {
    "id": "dialog-03",
    "name": "Dialog 3",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Deactivate two-step authentication (Email, Confirm password, Deactivate)",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Deactivate two-step authentication",
      "subtext": "Enter your password to deactivate the two-step authentication login.",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Email"
        },
        {
          "label": "Confirm password"
        },
        {
          "label": "Deactivate"
        },
        {
          "label": "Open Dialog"
        }
      ]
    }
  },
  {
    "id": "dialog-04",
    "name": "Dialog 4",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Create workspace (Create Workspace, Set workspace to private, Open Dialog) — toggle switch",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create workspace",
      "subtext": "Workspaces are shared environments where teams can connect to data",
      "traits": [
        "switch",
        "input"
      ],
      "items": [
        {
          "label": "Create Workspace"
        },
        {
          "label": "Set workspace to private"
        },
        {
          "label": "Open Dialog"
        },
        {
          "label": "My workspace"
        }
      ]
    }
  },
  {
    "id": "dialog-05",
    "name": "Dialog 5",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Invite members (Max Miller, Lena Wave, Emma Ross) — badges",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Invite members",
      "subtext": "Add new team members to your workspace. Please consider your",
      "traits": [
        "input",
        "badge"
      ],
      "items": [
        {
          "label": "Max Miller",
          "delta": "member"
        },
        {
          "label": "Lena Wave",
          "delta": "member"
        },
        {
          "label": "Emma Ross",
          "delta": "member"
        }
      ]
    }
  },
  {
    "id": "dialog-06",
    "name": "Dialog 6",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Add application (Connect, Choose a connection, postgres_live) — filter select",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Add application",
      "traits": [
        "select"
      ],
      "items": [
        {
          "label": "Connect"
        },
        {
          "label": "Choose a connection"
        },
        {
          "label": "postgres_live"
        },
        {
          "label": "postgres_test"
        }
      ]
    }
  },
  {
    "id": "dialog-07",
    "name": "Dialog 7",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Create saved query (Name, Description, Create)",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Create saved query",
      "subtext": "Create a new saved query to easily access and reuse your frequently",
      "traits": [
        "input",
        "textarea"
      ],
      "items": [
        {
          "label": "Name"
        },
        {
          "label": "Description"
        },
        {
          "label": "Create"
        },
        {
          "label": "Open Dialog"
        }
      ]
    }
  },
  {
    "id": "dialog-08",
    "name": "Dialog 8",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Plan Your Dream Vacation (Inspiration Photo, Start Planning, Open Dialog)",
    "defaultW": 5,
    "defaultH": 4,
    "hasCharts": false,
    "variant": {
      "heading": "Plan Your Dream Vacation",
      "subtext": "Start your journey by creating a new travel plan. Enter your",
      "traits": [
        "input"
      ],
      "items": [
        {
          "label": "Inspiration Photo"
        },
        {
          "label": "Start Planning"
        },
        {
          "label": "Open Dialog"
        },
        {
          "label": "e.g., Paris, France"
        }
      ]
    }
  },
  {
    "id": "dialog-09",
    "name": "Dialog 9",
    "categoryId": "dialogs",
    "categoryName": "Dialogs",
    "prismCategory": "Layout",
    "previewBlockId": "dialog_confirm_card",
    "description": "Ticket Information (First Notice of Loss, Policy Service, Claims Status) — filter select, inline callout",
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
        "multi_col"
      ],
      "items": [
        {
          "label": "First Notice of Loss",
          "value": "fnol"
        },
        {
          "label": "Policy Service",
          "value": "policy"
        },
        {
          "label": "Claims Status",
          "value": "claims"
        },
        {
          "label": "Emergency",
          "value": "emergency"
        }
      ]
    }
  }
];

export const OFFICIAL_TREMOR_BLOCK_ID_SET = new Set(OFFICIAL_TREMOR_BLOCKS.map((b) => b.id));

const OFFICIAL_BY_ID = new Map(OFFICIAL_TREMOR_BLOCKS.map((b) => [b.id, b]));

export function getOfficialTremorBlock(id: string | undefined): OfficialTremorBlockMeta | undefined {
  return id ? OFFICIAL_BY_ID.get(id) : undefined;
}

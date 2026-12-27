import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  WIDGET_REGISTRY,
  type ThemeTokens,
  type ValueFormat,
  type WidgetSpec,
  type WidgetType,
} from '@shared/index.js';

interface WidgetEditorModalProps {
  widget: WidgetSpec;
  theme: ThemeTokens;
  onSave: (updated: WidgetSpec) => void;
  onClose: () => void;
}

const FORMATS: ValueFormat[] = ['number', 'currency', 'percent', 'compact', 'integer', 'duration'];

export const WidgetEditorModal: React.FC<WidgetEditorModalProps> = ({
  widget,
  theme,
  onSave,
  onClose,
}) => {
  const [title, setTitle] = useState(widget.title);
  const [subtitle, setSubtitle] = useState(widget.subtitle || '');
  const [format, setFormat] = useState<string>(widget.format || '');
  const [type, setType] = useState<WidgetType>(widget.type);
  const [mapScope, setMapScope] = useState<'world' | 'us'>(
    widget.type === 'geo_map' ? widget.mapScope : 'world'
  );
  const [kpiValue, setKpiValue] = useState(
    widget.type === 'kpi_card' || (widget.type === 'tremor_block' && widget.value !== undefined)
      ? String(widget.value)
      : ''
  );
  const [targetValue, setTargetValue] = useState(
    (widget.type === 'kpi_card' || widget.type === 'tremor_block') && widget.target !== undefined
      ? String(widget.target)
      : ''
  );

  const swappable = WIDGET_REGISTRY[widget.type].swappableTo;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Record<string, unknown> = {
      ...widget,
      title: title.trim() || widget.title,
      subtitle: subtitle.trim() || undefined,
      format: format ? (format as ValueFormat) : undefined,
      type,
    };
    if (widget.type === 'geo_map') {
      updated.mapScope = mapScope;
    }
    if (widget.type === 'kpi_card' || widget.type === 'tremor_block') {
      if (kpiValue.trim()) {
        const asNum = Number(kpiValue);
        updated.value = Number.isFinite(asNum) ? asNum : kpiValue.trim();
      } else if (widget.type === 'tremor_block') {
        delete updated.value;
      }
      if (targetValue.trim()) {
        const asTarget = Number(targetValue);
        if (Number.isFinite(asTarget)) updated.target = asTarget;
      } else if (widget.type === 'tremor_block') {
        delete updated.target;
      }
    }
    onSave(updated as WidgetSpec);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div
        className="w-full max-w-md rounded-2xl border p-6"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          color: theme.colors.text,
          boxShadow: '0 24px 60px rgba(0,0,0,0.28)',
        }}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold">Edit Widget</h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:opacity-70 cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
              Subtitle
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Describe what this widget measures, compares, or informs"
              className="w-full resize-none rounded-xl border px-3 py-2 text-sm leading-snug outline-none"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
                Value Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
              >
                <option value="">Auto</option>
                {FORMATS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            {swappable.length > 0 && (
              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
                  Chart Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as WidgetType)}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                >
                  <option value={widget.type}>{WIDGET_REGISTRY[widget.type].label}</option>
                  {swappable.map((t) => (
                    <option key={t} value={t}>
                      {WIDGET_REGISTRY[t].label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {(widget.type === 'kpi_card' || widget.type === 'tremor_block') && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
                  Headline Value {widget.type === 'tremor_block' ? '(optional)' : ''}
                </label>
                <input
                  type="text"
                  value={kpiValue}
                  onChange={(e) => setKpiValue(e.target.value)}
                  placeholder="Auto from data"
                  className="w-full rounded-xl border px-3 py-2 text-sm font-mono-num outline-none"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
                  Target (optional)
                </label>
                <input
                  type="text"
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                  placeholder="e.g. 5000000"
                  className="w-full rounded-xl border px-3 py-2 text-sm font-mono-num outline-none"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                />
              </div>
            </div>
          )}

          {widget.type === 'geo_map' && (
            <div>
              <label className="mb-1 block text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
                Map Scope
              </label>
              <select
                value={mapScope}
                onChange={(e) => setMapScope(e.target.value as 'world' | 'us')}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
              >
                <option value="world">World Countries</option>
                <option value="us">United States</option>
              </select>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{ borderColor: theme.colors.border, color: theme.colors.textSecondary }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

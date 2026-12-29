import React from 'react';
import { Check } from 'lucide-react';

export type StepperStage = 1 | 2 | 3 | 4 | 5;

interface BriefStepperProps {
  currentStep: StepperStage;
  mode?: 'plan' | 'upload';
  onStepClick?: (step: StepperStage) => void;
}

export const BriefStepper: React.FC<BriefStepperProps> = ({
  currentStep,
  mode = 'plan',
  onStepClick,
}) => {
  const steps: Array<{ id: StepperStage; label: string }> =
    mode === 'upload'
      ? [
          { id: 1, label: 'Entry' },
          { id: 2, label: 'Upload Data' },
          { id: 4, label: 'Plan Review' },
          { id: 5, label: 'Studio' },
        ]
      : [
          { id: 1, label: 'Entry' },
          { id: 2, label: 'Blueprint' },
          { id: 3, label: 'Brief & Style' },
          { id: 4, label: 'Plan Review' },
          { id: 5, label: 'Studio' },
        ];

  return (
    <nav
      aria-label="Dashboard creation progress"
      className="mb-5 flex flex-wrap items-center gap-1.5 rounded-2xl border px-3 py-2"
      style={{
        borderColor: 'var(--d-border)',
        backgroundColor: 'var(--d-surface)',
        boxShadow: 'var(--d-shadow)',
      }}
    >
      {steps.map((step, idx) => {
        const isDone = step.id < currentStep;
        const isActive = step.id === currentStep;
        const canNavigate = isDone && typeof onStepClick === 'function';

        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!canNavigate}
              onClick={() => canNavigate && onStepClick?.(step.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-semibold transition ${
                canNavigate ? 'cursor-pointer hover:opacity-85' : 'cursor-default'
              }`}
              style={{
                backgroundColor: isActive
                  ? 'var(--d-primary-soft)'
                  : isDone
                    ? 'var(--d-canvas)'
                    : 'transparent',
                color: isActive
                  ? 'var(--d-primary)'
                  : isDone
                    ? 'var(--d-text)'
                    : 'var(--d-text-muted)',
              }}
            >
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold tabular-nums"
                style={{
                  backgroundColor: isDone
                    ? 'var(--d-positive)'
                    : isActive
                      ? 'var(--d-primary)'
                      : 'var(--d-surface-muted)',
                  color: isDone || isActive ? '#FFFFFF' : 'var(--d-text-muted)',
                }}
              >
                {isDone ? <Check className="h-2.5 w-2.5" /> : idx + 1}
              </span>
              <span>{step.label}</span>
            </button>
            {idx < steps.length - 1 && (
              <span className="h-px w-3 sm:w-5" style={{ backgroundColor: 'var(--d-border)' }} aria-hidden="true" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

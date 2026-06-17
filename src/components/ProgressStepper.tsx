import { Check } from 'lucide-react'

interface Step {
  label: string
  completed: boolean
}

interface ProgressStepperProps {
  steps: Step[]
}

export function ProgressStepper({ steps }: ProgressStepperProps) {
  const activeIndex = steps.findIndex((step) => !step.completed)

  return (
    <div className="app-card p-5">
      <div className="flex gap-4 overflow-x-auto pb-1">
        {steps.map((step, index) => (
          <div key={step.label} className="flex min-w-[160px] flex-1 items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition ${
                step.completed
                  ? 'bg-gradient-to-br from-[#0F766E] to-[#16A34A] text-white shadow-md'
                  : index === activeIndex
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-slate-100 text-slate-500'
              }`}
            >
              {step.completed ? <Check className="h-5 w-5" /> : index + 1}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0B1F33]">{step.label}</p>
              <p className="text-xs text-slate-500">{step.completed ? 'Завершено' : index === activeIndex ? 'Активный шаг' : 'Ожидает'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

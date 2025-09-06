import { WorkflowStep } from '@/shared/types';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { cn } from '@/react-app/lib/utils';

interface ProgressBarProps {
  steps: WorkflowStep[];
  currentPhase: string;
}

export default function ProgressBar({ steps, currentPhase }: ProgressBarProps) {
  const getCurrentStepIndex = () => {
    return steps.findIndex(step => step.phase === currentPhase);
  };

  const currentIndex = getCurrentStepIndex();

  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isCompleted = step.completed;
            const isCurrent = step.phase === currentPhase;
            const isPast = index < currentIndex;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200",
                    isCompleted 
                      ? "bg-green-500 border-green-500 text-white" 
                      : isCurrent 
                        ? "bg-blue-500 border-blue-500 text-white"
                        : isPast
                          ? "bg-gray-300 border-gray-300 text-gray-600"
                          : "bg-white border-gray-300 text-gray-400"
                  )}>
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : isCurrent ? (
                      <Clock className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <div className={cn(
                      "text-sm font-medium",
                      isCompleted 
                        ? "text-green-600" 
                        : isCurrent 
                          ? "text-blue-600"
                          : "text-gray-500"
                    )}>
                      {step.title}
                    </div>
                    <div className="text-xs text-gray-400 max-w-24 leading-tight">
                      {step.description}
                    </div>
                  </div>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={cn(
                    "w-16 h-0.5 mx-4 transition-all duration-200",
                    isPast || isCompleted 
                      ? "bg-green-500" 
                      : "bg-gray-200"
                  )} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

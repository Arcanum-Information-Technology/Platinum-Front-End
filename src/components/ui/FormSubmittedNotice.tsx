import { CheckCircle2 } from "lucide-react";

interface FormSubmittedNoticeProps {
  title: string;
  description: string;
  buttonLabel: string;
  onReset: () => void;
  className?: string;
}

export function FormSubmittedNotice({
  title,
  description,
  buttonLabel,
  onReset,
  className = "py-10 text-center space-y-3",
}: FormSubmittedNoticeProps) {
  return (
    <div className={className}>
      <CheckCircle2 className="w-12 h-12 text-[#9A6F21] mx-auto" />
      <h3 className="font-serif text-2xl text-[#1A1D24]">{title}</h3>
      <p className="text-sm text-[#4A4F5A] max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-2 px-6 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-wider uppercase cursor-pointer"
      >
        {buttonLabel}
      </button>
    </div>
  );
}

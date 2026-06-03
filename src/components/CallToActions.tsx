import { ChevronDown, ExternalLink } from 'lucide-react';

type Props = {
  showForm: boolean;
  onToggle: () => void;
};

export default function CallToActions({ showForm, onToggle }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
      <a
        href="https://locohome.coop/retrofit/#heatpump"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
      >
        Find Out More
        <ExternalLink className="w-5 h-5" />
      </a>

      <button
        onClick={onToggle}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary rounded-lg border-2 border-primary hover:bg-accent transition-colors"
      >
        {showForm ? 'Hide' : 'Customize'} Calculation
        <ChevronDown className={`w-5 h-5 transition-transform ${showForm ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}

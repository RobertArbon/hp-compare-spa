import { Leaf, PoundSterling } from 'lucide-react';

type Savings = {
  money: number;
  carbon: number;
};

type Props = {
  savings: Savings;
};

export default function SavingsDisplay({ savings }: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-12">
      <div className="bg-white rounded-lg p-8 shadow-lg border-2 border-blue-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <PoundSterling className="w-8 h-8 text-blue-600" />
          </div>
          <h2>Annual Savings</h2>
        </div>
        <div className="text-[3rem] leading-none text-blue-600 mb-2">
          £{Math.abs(savings.money).toFixed(0)}
        </div>
        <p className="text-muted-foreground">
          {savings.money >= 0 ? 'saved per year' : 'additional cost per year'}
        </p>
      </div>

      <div className="bg-white rounded-lg p-8 shadow-lg border-2 border-green-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-100 p-3 rounded-full">
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
          <h2>Carbon Reduction</h2>
        </div>
        <div className="text-[3rem] leading-none text-green-600 mb-2">
          {Math.abs(savings.carbon).toFixed(0)}
        </div>
        <p className="text-muted-foreground">
          kg CO₂ {savings.carbon >= 0 ? 'saved per year' : 'additional per year'}
        </p>
      </div>
    </div>
  );
}

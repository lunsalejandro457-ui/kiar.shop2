import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface LegalAccordionProps {
  items: AccordionItem[];
}

export function LegalAccordion({ items }: LegalAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="border-t border-kiar-gray-light">
      {items.map((item, index) => (
        <div key={index} className="border-b border-kiar-gray-light">
          <button
            onClick={() => toggle(index)}
            className="w-full flex items-center justify-between py-5 text-left group"
          >
            <span
              className={cn(
                'font-h3 font-semibold text-lg transition-colors duration-200',
                openIndex === index ? 'text-kiar-black' : 'text-kiar-charcoal group-hover:text-kiar-black'
              )}
            >
              {item.title}
            </span>
            <ChevronDown
              className={cn(
                'w-5 h-5 text-kiar-gray-mid transition-transform duration-300 flex-shrink-0 ml-4',
                openIndex === index && 'rotate-180 text-kiar-black'
              )}
            />
          </button>
          <div
            className={cn(
              'overflow-hidden transition-all duration-300 ease-out',
              openIndex === index ? 'max-h-[800px] opacity-100 pb-5' : 'max-h-0 opacity-0'
            )}
          >
            <div className="pl-0 md:pl-6 text-kiar-charcoal font-body leading-relaxed">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

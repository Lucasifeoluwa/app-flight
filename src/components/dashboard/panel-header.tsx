import { Info } from 'lucide-react';
import { ReactNode } from 'react';

type PanelHeaderProps = {
  title: string;
  hint?: string;
  actions?: ReactNode;
};

/**
 * Context panel header (README §6.3): 56px tall, title + info icon,
 * right side holds panel-level actions, hairline bottom border.
 */
const PanelHeader = ({ title, hint, actions }: PanelHeaderProps) => {
  return (
    <div className='flex h-14 shrink-0 items-center justify-between border-b border-border px-6'>
      <div className='flex items-center gap-2'>
        <h1 className='h1'>{title}</h1>
        {hint && (
          <span title={hint} className='text-muted-foreground'>
            <Info className='size-4' strokeWidth={1.5} />
          </span>
        )}
      </div>
      {actions}
    </div>
  );
};

export default PanelHeader;

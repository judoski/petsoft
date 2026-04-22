import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface Props {
    children: ReactNode;
    className?: string;
}

export default function H1({ children, className }: Props) {
    return (
        <div className={cn('font-medium text-2xl leading-6', className)}>
            {children}
        </div>
    );
}

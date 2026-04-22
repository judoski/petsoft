import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
    className?: string;
}

export default function ContentBlock({ children, className }: Props) {
    return (
        <div
            className={cn(
                'bg-[#F7F8FA]  overflow-hidden h-full w-full rounded-[6px] shadow-sm',
                className
            )}
        >
            {children}
        </div>
    );
}

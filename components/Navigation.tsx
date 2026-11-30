import Panel from '@/components/Panel';
import NavButton from '@/components/NavButton';

export default function Navigation({ children }: { children: React.ReactNode }) {
    return (
        <Panel className="sticky top-0 z-20 w-2/3 h-12 text-ink text-2xl m-5" padding={1} as="header">
            <div className="flex justify-between h-full w-full items-center pl-2">
                <p className="pointer-events-none">// riley's website</p>
                <div className="space-x-1">
                    {children}
                </div>
            </div>
        </Panel>
    );
}
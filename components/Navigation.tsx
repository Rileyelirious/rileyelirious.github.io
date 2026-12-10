import Panel from '@/components/Panel';
import NavButton from '@/components/NavButton';

export default function Navigation({ children }: { children: React.ReactNode }) {
    return (
        <Panel className="sticky top-0 z-20 w-3/4 min-h-12 text-ink text-2xl m-5" padding={1} as="header">
            <div className="flex justify-between h-full w-full items-center pl-2">
                <b className="pointer-events-none text-3xl">// riley's website</b>
                <div className="max-w-8/10 flex flex-wrap gap-1 items-center justify-end">
                    {children}
                </div>
            </div>
        </Panel>
    );
}

interface SectionProps {
    title: string;
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, children }) => (
    <div className="border-t pt-6">
        <h3 className="mb-4 text-lg font-semibold">{title}</h3>
        {children}
    </div>
);

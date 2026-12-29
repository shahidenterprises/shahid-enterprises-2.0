import tpl from '@/app/home/HomeTemplate.module.css';

// Scroll reveal for the homepage. It moves the block up as it enters view, but its text is always visible.
// Its delay prop is kept so existing call sites still work.
export default function HomeReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={`${tpl.reveal} ${className}`.trim()}>{children}</div>;
}

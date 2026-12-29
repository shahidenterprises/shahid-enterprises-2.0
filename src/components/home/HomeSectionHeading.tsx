import tpl from '@/app/home/HomeTemplate.module.css';

interface HomeSectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
}

// Same content as SectionHeading, with the homepage template styling.
export default function HomeSectionHeading({ label, title, subtitle }: HomeSectionHeadingProps) {
  return (
    <div className={tpl.head}>
      {label && <span className={tpl.label}>{label}</span>}
      <h2 className={tpl.title}>{title}</h2>
      <div className={tpl.accentLine}></div>
      {subtitle && <p className={tpl.sub}>{subtitle}</p>}
    </div>
  );
}

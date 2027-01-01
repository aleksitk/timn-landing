import type { ReactNode } from 'react';

type Props = { strong: string; rest: string; children?: ReactNode; className?: string };

export default function SectionHeading({ strong, rest, children, className = '' }: Props) {
  return (
    <div className={`heading ${className}`}>
      <h2>
        <strong>{strong}</strong>
        {rest}
      </h2>
      {children && <p>{children}</p>}
    </div>
  );
}

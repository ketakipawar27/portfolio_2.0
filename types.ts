
import { ReactNode } from 'react';

export interface BaseComponentProps {
  children?: ReactNode;
  className?: string;
}

export interface SectionProps extends BaseComponentProps {
  id: string;
  title?: string;
}

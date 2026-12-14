import type { ElementType } from 'react';
import type { RichString } from '@/types/content';

type RichTextProps = { html: RichString; as?: ElementType; className?: string };

/**
 * Toont inline-HTML (<b>, <br>, &nbsp;) uit src/data. Die inhoud is statisch en door ons geschreven;
 * gebruik dit component nooit voor tekst van gebruikers.
 */
export const RichText = ({ html, as: Tag = 'span', className }: RichTextProps) => (
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

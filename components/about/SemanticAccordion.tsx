"use client";

export interface SemanticKeynoteItem {
  title: string;
  description: string;
}

export interface NerTagsData {
  organization?: string | string[];
  person?: string | string[];
  author?: string | string[];
  location?: string | string[];
  productOrService?: string | string[];
  conceptOrTheme?: string | string[];
}

export interface SemanticAccordionProps {
  buttonTitle?: string;
  semanticKeynotes?: SemanticKeynoteItem[];
  nerTags?: NerTagsData;
  seoKeywords?: string[];
  defaultOpen?: boolean;
  className?: string;
}

export default function SemanticAccordion(_props: SemanticAccordionProps) {
  return null;
}

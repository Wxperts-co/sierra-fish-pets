"use client";

import {
  ALL_ACCELERATOR_DATA,
  AcceleratorPageData,
} from "@/lib/aiAcceleratorData";

export { ALL_ACCELERATOR_DATA };
export type { AcceleratorPageData };

export interface DynamicSemanticAccordionProps {
  pageKey?: string;
  data?: AcceleratorPageData;
  title?: string;
  defaultOpen?: boolean;
  className?: string;
}

export default function DynamicSemanticAccordion(
  _props: DynamicSemanticAccordionProps
) {
  return null;
}

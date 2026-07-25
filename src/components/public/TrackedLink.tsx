"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = ComponentProps<typeof Link> & {
  eventName?: string;
  eventProperties?: Record<string, string | number | boolean | null>;
  children: ReactNode;
};

export function TrackedLink({ eventName, eventProperties, onClick, children, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        if (eventName) trackEvent(eventName, eventProperties);
        onClick?.(event);
      }}
    >
      {children}
    </Link>
  );
}

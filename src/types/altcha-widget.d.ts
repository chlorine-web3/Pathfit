import type { DetailedHTMLProps, HTMLAttributes } from "react";

export interface AltchaWidgetElement extends HTMLElement {
  verify: (options?: { minDuration?: number }) => Promise<{ payload: string } | null>;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "altcha-widget": DetailedHTMLProps<HTMLAttributes<AltchaWidgetElement>, AltchaWidgetElement> & {
        challenge?: string;
        auto?: "off" | "onfocus" | "onload" | "onsubmit";
        display?: "standard" | "bar" | "floating" | "overlay" | "invisible";
        name?: string;
      };
    }
  }
}

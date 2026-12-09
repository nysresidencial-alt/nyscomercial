declare module "motion/react" {
  import type { ReactNode, HTMLAttributes, AnchorHTMLAttributes } from "react";

  export interface Transition {
    duration?: number;
    delay?: number;
    ease?: string | number[];
    type?: "spring" | "tween" | "inertia";
    stiffness?: number;
    damping?: number;
  }

  export type MotionStyleProps = {
    opacity?: number;
    x?: number | string;
    y?: number | string;
    scale?: number;
    height?: number | string;
    clipPath?: string;
  };

  export interface MotionCommonProps {
    initial?: MotionStyleProps | boolean;
    animate?: MotionStyleProps;
    exit?: MotionStyleProps;
    transition?: Transition;
    children?: ReactNode;
  }

  export const AnimatePresence: React.FC<{
    children?: ReactNode;
    mode?: "sync" | "wait" | "popLayout";
    initial?: boolean;
  }>;

  export const motion: {
    div: React.FC<HTMLAttributes<HTMLDivElement> & MotionCommonProps>;
    a: React.FC<AnchorHTMLAttributes<HTMLAnchorElement> & MotionCommonProps>;
    span: React.FC<HTMLAttributes<HTMLSpanElement> & MotionCommonProps>;
  };
}

import type { ReactElement, ReactNode } from "react";

export interface WarmTooltipGroupProps {
  delay?: number;
  warmWindow?: number;
  travel?: number;
  lean?: number;
  onWarmChange?: (warm: boolean) => void;
  children?: ReactNode;
}

export interface WarmTooltipProps {
  content: ReactNode;
  shortcut?: string;
  children: ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  delay?: number;
  warmWindow?: number;
  surfaceColor?: string;
  inkColor?: string;
  size?: "sm" | "md" | "lg";
  radius?: number;
  gap?: number;
  arrow?: boolean;
  popDuration?: number;
  popScale?: number;
  popBlur?: number;
  showFuse?: boolean;
  longPress?: number;
  disabled?: boolean;
  className?: string;
}

export declare const WarmTooltipGroup: React.ForwardRefExoticComponent<
  WarmTooltipGroupProps & React.RefAttributes<{ reset: () => void }>
>;
declare const WarmTooltip: React.FC<WarmTooltipProps>;
export default WarmTooltip;

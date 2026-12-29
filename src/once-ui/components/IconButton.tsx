"use client";

import classNames from "classnames";
import type React from "react";
import { forwardRef, type ReactNode, useEffect, useState, useId } from "react";
import { Flex, Icon, Tooltip } from ".";
import buttonStyles from "./Button.module.scss";
import { ElementType } from "./ElementType";
import iconStyles from "./IconButton.module.scss";

interface CommonProps {
  /** Icon name */
  icon?: string;
  /** Element ID */
  id?: string;
  /** Size of the button */
  size?: "s" | "m" | "l";
  /** Border radius */
  radius?:
    | "none"
    | "top"
    | "right"
    | "bottom"
    | "left"
    | "top-left"
    | "top-right"
    | "bottom-right"
    | "bottom-left";
  /** Tooltip text */
  tooltip?: string;
  /** Tooltip position */
  tooltipPosition?: "top" | "bottom" | "left" | "right";
  /** Visual variant */
  variant?: "primary" | "secondary" | "tertiary" | "danger" | "ghost";
  /** Custom class name */
  className?: string;
  /** Custom styles */
  style?: React.CSSProperties;
  /** HREF for anchor link */
  href?: string;
  /** Content children (overrides icon) */
  children?: ReactNode;
}

export type IconButtonProps = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>;
type AnchorProps = CommonProps & React.AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * A button component intended for displaying an icon.
 */
const IconButton = forwardRef<HTMLButtonElement, IconButtonProps | AnchorProps>(
  (
    {
      icon = "refresh",
      size = "m",
      id,
      radius,
      tooltip,
      tooltipPosition = "top",
      variant = "primary",
      href,
      children,
      className,
      style,
      onFocus,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const [isTooltipVisible, setTooltipVisible] = useState(false);
    const [isHover, setIsHover] = useState(false);

    const generatedId = useId();
    const tooltipId = tooltip ? `${id || generatedId}-tooltip` : undefined;

    const handleFocus = (event: React.FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => {
      setIsHover(true);
      if (onFocus) onFocus(event as any);
    };

    const handleBlur = (event: React.FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => {
      setIsHover(false);
      if (onBlur) onBlur(event as any);
    };

    useEffect(() => {
      let timer: NodeJS.Timeout;
      if (isHover) {
        timer = setTimeout(() => {
          setTooltipVisible(true);
        }, 400);
      } else {
        setTooltipVisible(false);
      }

      return () => clearTimeout(timer);
    }, [isHover]);

    const content = (
      <>
        {children ? children : <Icon name={icon} size="s" />}
        {tooltip && isTooltipVisible && (
          <Flex position="absolute" zIndex={1} className={iconStyles[tooltipPosition]}>
            <Tooltip id={tooltipId} label={tooltip} />
          </Flex>
        )}
      </>
    );

    const radiusSize = size === "s" || size === "m" ? "m" : "l";
    const isDisabled = (props as any).disabled;

    return (
      <ElementType
        id={id}
        href={href}
        ref={ref}
        aria-disabled={isDisabled ? "true" : undefined}
        aria-describedby={tooltip && isTooltipVisible ? tooltipId : undefined}
        className={classNames(
          (variant === "primary" || variant === "secondary") && "glass-control",
          variant === "secondary" && "glass-secondary",
          buttonStyles.button,
          buttonStyles[variant],
          iconStyles[size],
          radius === "none"
            ? "radius-none"
            : radius
              ? `radius-${radiusSize}-${radius}`
              : `radius-${radiusSize}`,
          "text-decoration-none",
          "button",
          "cursor-interactive",
          className,
        )}
        style={style}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label={props["aria-label"] || tooltip || (!children ? icon : undefined)}
        {...(!href ? { type: "button" } : {})}
        {...props}
      >
        <Flex fill center>
          {content}
        </Flex>
      </ElementType>
    );
  },
);

IconButton.displayName = "IconButton";

export { IconButton };

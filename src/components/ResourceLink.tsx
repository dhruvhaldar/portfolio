import type { ReactNode } from "react";
import { Flex, Spotlight, Text } from "@/once-ui/components";
import styles from "./ResourceLink.module.css";

type ResourceLinkProps = {
  href: string;
  icon: ReactNode;
  children: string;
  type?: string;
};

export function ResourceLink({ href, icon, children, type }: ResourceLinkProps) {
  return (
    <Spotlight style={{ borderRadius: "var(--radius-l)" }}>
      <a href={href} type={type} target="_blank" rel="noopener noreferrer"
        className={`glass-panel ${styles.link}`}>
        <Flex gap="12" vertical="center">
          {icon}
          <Text variant="body-default-m" onBackground="neutral-strong">
            {children}
          </Text>
        </Flex>
      </a>
    </Spotlight>
  );
}

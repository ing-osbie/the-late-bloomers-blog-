import React from "react";

interface ShowcaseWrapperProps {
  children: React.ReactNode;
}

export default function ShowcaseWrapper({ children }: ShowcaseWrapperProps) {
  return <>{children}</>;
}

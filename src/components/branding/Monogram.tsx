"use client";

import BrandIcon from "./BrandIcon";

interface MonogramProps {
  size?: number;
}

export default function Monogram({ size = 54 }: MonogramProps) {
  return <BrandIcon size={size} />;
}

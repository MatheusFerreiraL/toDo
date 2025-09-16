import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva("front-sans text-gray-400", {
  variants: {
    variant: {
      "body-sm-bold": "text-sm leading-5 font-semibold",
      "body-md": "text-base leading-6 font-normal",
      "body-md-bold": "text-base leading-6 font-semibold",
    },
  },
  defaultVariants: {
    variant: "body-md",
  },
});

interface TextProps extends VariantProps<typeof textVariants> {
  // below, using the keyof .... instrisicelements, create a 'union' type with all valid HTML tags. the '?' makes it an optional property
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  //below, using the 'ReactNode' it's a more embracing type to represent anything that can be rendered by React
  children?: React.ReactNode;
}

export default function Text({
  as = "span",
  variant,
  className,
  children,
  ...props
}: TextProps) {
  return React.createElement(
    as,
    {
      className: textVariants({ variant, className }),
      ...props,
    },
    children
  );
}

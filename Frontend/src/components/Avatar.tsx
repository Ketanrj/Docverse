import React from "react";
import clsx from "clsx";

type AvatarProps = {
  size?: "sm" | "md" | "lg";
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
};

const sizeClasses = {
  xs: "w-8 h-8 text-sm",
  sm: "w-10 h-10 text-sm",
  md: "w-12 h-12 text-base",
  lg: "w-16 h-16 text-lg",
};

export const Avatar: React.FC<AvatarProps> = ({
  size = "md",
  src,
  alt,
  title,
  subtitle,
}) => {
  return (
    <div className="flex items-center space-x-3">
      <img
        src={src}
        alt={alt}
        className={clsx("rounded-full object-cover", sizeClasses[size])}
      />
      <div className="flex flex-col">
        <span className="font-semibold text-gray-900">{title}</span>
        {subtitle && <span className="text-sm text-gray-500">{subtitle}</span>}
      </div>
    </div>
  );
};

import React from "react";

type LoadingStrategy = "eager" | "lazy";

interface MapProps {
  location: string;
  className?: string;
  allowFullScreen?: boolean;
  loading?: LoadingStrategy;
  ariaLabel?: string;
  title?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

const DEFAULT_PROPS = {
  className: "w-full h-full absolute rounded-2xl",
  allowFullScreen: false,
  loading: "lazy" as LoadingStrategy,
  ariaLabel: "Interactive map",
  title: "Location Map",
  referrerPolicy:
    "no-referrer-when-downgrade" as React.HTMLAttributeReferrerPolicy,
};

export const Map = ({
  location,
  className = DEFAULT_PROPS.className,
  allowFullScreen = DEFAULT_PROPS.allowFullScreen,
  loading = DEFAULT_PROPS.loading,
  ariaLabel = DEFAULT_PROPS.ariaLabel,
  title = DEFAULT_PROPS.title,
  referrerPolicy = DEFAULT_PROPS.referrerPolicy,
}: MapProps) => {
  if (!location) {
    console.error("Map component requires a location prop");
    return null;
  }

  return (
    <iframe
      title={title}
      src={location}
      loading={loading}
      allowFullScreen={allowFullScreen}
      referrerPolicy={referrerPolicy}
      className={className}
      style={{ border: 0 }}
      aria-label={ariaLabel}
      allow="geolocation *; fullscreen"
    />
  );
};

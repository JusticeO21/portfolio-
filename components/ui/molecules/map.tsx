import React from "react";

interface MapProps {
  location: string;
  className?: string;
  allowFullScreen?: boolean;
  loading?: "eager" | "lazy";
}

export const Map = ({
  location,
  className = "w-full h-full absolute rounded-2xl",
  allowFullScreen = false,
  loading = "lazy",
}: MapProps) => {
  return (
    <iframe
      title="Location Map"
      src={location}
      loading={loading}
      allowFullScreen={allowFullScreen}
      referrerPolicy="no-referrer-when-downgrade"
      className={className}
      style={{ border: 0 }}
      aria-label="Interactive map"
    />
  );
};

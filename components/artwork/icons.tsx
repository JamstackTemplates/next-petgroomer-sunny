import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, className = 'h-6 w-6 shrink-0', ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function TubIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 11h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2Z" />
      <path d="M2 11h20" />
      <path d="M7 18l-1 3M17 18l1 3" />
      <circle cx="9" cy="7.5" r="2" />
      <circle cx="14.5" cy="6.5" r="2.5" />
    </Icon>
  );
}

export function CombIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 17 17 4a2.2 2.2 0 0 1 3 3L7 20a2.2 2.2 0 0 1-3-3Z" />
      <path d="m14 7 2 2M11.5 9.5l2 2M9 12l2 2M6.5 14.5l2 2" />
    </Icon>
  );
}

export function ClippersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="7" y="7" width="10" height="14" rx="3" />
      <path d="M8 7V4h8v3" />
      <path d="M10 4v3M12 4v3M14 4v3" />
      <circle cx="12" cy="14" r="1.5" />
    </Icon>
  );
}

export function NailFileIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 19 16.5 7.5a2.8 2.8 0 0 1 4 4L9 23" />
      <path d="M4 20a2.8 2.8 0 0 1 0-4L15.5 4.5a2.8 2.8 0 1 1 4 4L8 20a2.8 2.8 0 0 1-4 0Z" />
      <path d="m11 11 2 2" />
    </Icon>
  );
}

export function ToothbrushIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 19 17 6" />
      <path d="m14 9 3-3 3 3-3 3" />
      <path d="m15.5 7.5 1.5 1.5M17 6l1.5 1.5" />
      <path d="M3 20l2-2" />
    </Icon>
  );
}

export function BlueberryIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="13" r="7" />
      <path d="M9.5 6.5 12 4l2.5 2.5" />
      <path d="M10 11.5a2.5 2.5 0 0 1 2.5-2" />
    </Icon>
  );
}

export function PawBalmIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <ellipse cx="12" cy="9" rx="8" ry="3.5" />
      <path d="M4 9v6c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V9" />
      <circle cx="12" cy="14.5" r="1.3" />
    </Icon>
  );
}

export function DryerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 9a4 4 0 0 1 4-4h6l4 2v4l-4 2H8a4 4 0 0 1-4-4Z" />
      <path d="M8 13v6a1.5 1.5 0 0 0 3 0v-6" />
      <path d="M20 7.5h1.5M20 10.5h2" />
    </Icon>
  );
}

export function TowelIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <path d="M4 10h16M4 14h16" />
      <path d="M8 19v2M12 19v2M16 19v2" />
    </Icon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Icon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </Icon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </Icon>
  );
}

export function EnvelopeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </Icon>
  );
}

export function PawIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 19.5c-2.6 0-4.5-1.2-4.5-3.2 0-1.9 2.1-4.3 4.5-4.3s4.5 2.4 4.5 4.3c0 2-1.9 3.2-4.5 3.2Z" />
      <circle cx="6.5" cy="10.5" r="1.6" />
      <circle cx="10.2" cy="7.5" r="1.7" />
      <circle cx="13.8" cy="7.5" r="1.7" />
      <circle cx="17.5" cy="10.5" r="1.6" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

import React from 'react';
import type { EquipSlot } from '../game/types';

interface IconProps {
  className?: string;
}

export function PixelQuestLogo({ className = 'w-72 h-auto' }: IconProps) {
  return (
    <svg
      viewBox="0 0 360 112"
      className={className}
      role="img"
      aria-label="PIXEL QUEST"
    >
      <defs>
        <linearGradient id="pqGoldFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF2B8" />
          <stop offset="42%" stopColor="#E7B94B" />
          <stop offset="100%" stopColor="#9A6916" />
        </linearGradient>
        <linearGradient id="pqTurquoiseGem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#99F6E4" />
          <stop offset="50%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <filter id="pqLogoShadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#040C09" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* Ornamental top crest banner */}
      <g filter="url(#pqLogoShadow)">
        <path
          d="M66 26 L180 12 L294 26 L278 40 L180 28 L82 40 Z"
          fill="#15382B"
          stroke="#D4A843"
          strokeWidth="2"
        />
        {/* Leaf flourishes */}
        <path
          d="M44 58 C24 54 16 40 22 28 C34 32 42 42 46 52"
          fill="#1E4D3B"
          stroke="#D4A843"
          strokeWidth="1.8"
        />
        <path
          d="M316 58 C336 54 344 40 338 28 C326 32 318 42 314 52"
          fill="#1E4D3B"
          stroke="#D4A843"
          strokeWidth="1.8"
        />

        {/* Central glowing turquoise crystal */}
        <polygon
          points="180,4 190,16 180,29 170,16"
          fill="url(#pqTurquoiseGem)"
          stroke="#FCE7A8"
          strokeWidth="1.5"
        />

        {/* Carved fantasy wordmark */}
        <text
          x="180"
          y="72"
          textAnchor="middle"
          fill="#231409"
          stroke="#231409"
          strokeWidth="7"
          strokeLinejoin="round"
          style={{
            fontFamily: "'Cinzel Decorative', 'Cinzel', Georgia, serif",
            fontWeight: 900,
            fontSize: '42px',
            letterSpacing: '0.06em',
          }}
        >
          PIXEL QUEST
        </text>
        <text
          x="180"
          y="70"
          textAnchor="middle"
          fill="url(#pqGoldFace)"
          stroke="#6F4B10"
          strokeWidth="1.4"
          style={{
            fontFamily: "'Cinzel Decorative', 'Cinzel', Georgia, serif",
            fontWeight: 900,
            fontSize: '42px',
            letterSpacing: '0.06em',
          }}
        >
          PIXEL QUEST
        </text>

        {/* Bottom carved sword underline */}
        <path
          d="M72 86 L166 86 L180 96 L194 86 L288 86"
          fill="none"
          stroke="#D4A843"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="180" cy="87" r="4" fill="url(#pqTurquoiseGem)" stroke="#FCE7A8" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function GoldCoinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="coinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="50%" stopColor="#E1B243" />
          <stop offset="100%" stopColor="#926312" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="#5A3908" />
      <circle cx="12" cy="11.5" r="9" fill="url(#coinGrad)" stroke="#FCE7A8" strokeWidth="1.2" />
      <circle cx="12" cy="11.5" r="6.2" fill="none" stroke="#9A6B16" strokeWidth="1.2" />
      <path d="M12 7.5 L13.8 11.5 L12 15.5 L10.2 11.5 Z" fill="#FFF2B8" stroke="#7A520E" strokeWidth="0.9" />
    </svg>
  );
}

export function TurquoiseCrystalIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon points="12,2 19,9 15,21 9,21 5,9" fill="#0F766E" stroke="#134E4A" strokeWidth="1.5" />
      <polygon points="12,3 18,9.5 12,20 6,9.5" fill="#2DD4BF" />
      <polygon points="12,3 18,9.5 12,12" fill="#99F6E4" />
      <polygon points="12,3 6,9.5 12,12" fill="#5EEAD4" />
    </svg>
  );
}

export function HeartVitalityIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 20.5 C12 20.5 3.5 15 3.5 8.8 C3.5 5.8 5.8 3.8 8.3 3.8 C10 3.8 11.4 4.7 12 6 C12.6 4.7 14 3.8 15.7 3.8 C18.2 3.8 20.5 5.8 20.5 8.8 C20.5 15 12 20.5 12 20.5 Z"
        fill="#DC2626"
        stroke="#450A0A"
        strokeWidth="1.6"
      />
      <path
        d="M6.8 7.5 C7.5 6.2 8.7 5.8 9.8 6.2"
        fill="none"
        stroke="#FCA5A5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SwordStrengthIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M19.5 4.5 L10 14 L8 12 L17.5 2.5 L21 3 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.4" />
      <path d="M19.5 4.5 L11.5 12.5" stroke="#2DD4BF" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.5 11.5 L12.5 17.5" stroke="#D4A843" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8.5 15.5 L4.5 19.5" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="4.2" cy="19.8" r="1.6" fill="#F5D37A" />
    </svg>
  );
}

export function SpeedBootIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M6 5 H12 V13 L18.5 15.5 C19.5 16 20 17.5 19 19 H5 V6 C5 5.4 5.4 5 6 5 Z"
        fill="#0F766E"
        stroke="#1E293B"
        strokeWidth="1.5"
      />
      <path d="M5 18 H19.5" stroke="#D4A843" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 7 L19 5 M14 10 L18 9" stroke="#5EEAD4" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldDefenceIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 3 L19.5 6 V11.5 C19.5 16.2 16.2 19.6 12 21 C7.8 19.6 4.5 16.2 4.5 11.5 V6 L12 3 Z"
        fill="#1E4D3B"
        stroke="#D4A843"
        strokeWidth="1.8"
      />
      <path d="M12 5.5 V18.2" stroke="#F5D37A" strokeWidth="1.4" />
      <path d="M7.5 10.5 H16.5" stroke="#F5D37A" strokeWidth="1.4" />
    </svg>
  );
}

export function ChestIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="9" width="18" height="11" rx="2" fill="#593C29" stroke="#D4A843" strokeWidth="1.6" />
      <path d="M3 10 C3 6.5 6 5 12 5 C18 5 21 6.5 21 10 Z" fill="#7C4D2B" stroke="#D4A843" strokeWidth="1.6" />
      <line x1="3" y1="11.5" x2="21" y2="11.5" stroke="#F5D37A" strokeWidth="1.6" />
      <rect x="10.2" y="10.2" width="3.6" height="4.2" rx="0.8" fill="#F5D37A" stroke="#451A03" strokeWidth="1" />
    </svg>
  );
}

export function PadlockIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M8 10 V7.5 C8 5 9.8 3.5 12 3.5 C14.2 3.5 16 5 16 7.5 V10"
        fill="none"
        stroke="#E5D5B5"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="5.5" y="10" width="13" height="10.5" rx="2.2" fill="#3A261A" stroke="#D4A843" strokeWidth="1.6" />
      <circle cx="12" cy="14.5" r="1.5" fill="#F5D37A" />
      <path d="M12 15.5 V18" stroke="#F5D37A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function StarPipIcon({ filled = true, className = 'w-4 h-4' }: IconProps & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon
        points="12,2.5 14.9,8.5 21.5,9.4 16.7,14 17.9,20.5 12,17.3 6.1,20.5 7.3,14 2.5,9.4 9.1,8.5"
        fill={filled ? '#F5D37A' : 'rgba(20, 40, 32, 0.7)'}
        stroke={filled ? '#8B651D' : '#576D63'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SlotGlyph({ slot, className = 'w-5 h-5' }: { slot: EquipSlot; className?: string }) {
  switch (slot) {
    case 'weapon':
      return <SwordStrengthIcon className={className} />;
    case 'armor':
      return <ShieldDefenceIcon className={className} />;
    case 'boots':
      return <SpeedBootIcon className={className} />;
    case 'helm':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5 13 C5 7.5 8 4.5 12 4.5 C16 4.5 19 7.5 19 13 V18 H15 V13 H9 V18 H5 Z" fill="#1E4D3B" stroke="#D4A843" strokeWidth="1.6" />
          <path d="M12 4.5 V11" stroke="#F5D37A" strokeWidth="1.4" />
        </svg>
      );
    case 'amulet':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M7 5 C7 10 17 10 17 5" fill="none" stroke="#D4A843" strokeWidth="1.6" />
          <polygon points="12,9 17,14.5 12,20 7,14.5" fill="#2DD4BF" stroke="#FCE7A8" strokeWidth="1.5" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="13.5" r="6" fill="none" stroke="#D4A843" strokeWidth="2.5" />
          <polygon points="12,4 15,7.5 12,10.5 9,7.5" fill="#F59E0B" stroke="#FCE7A8" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function NavHomeIcon({ active, className = 'w-6 h-6' }: IconProps & { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M3.5 11.2 L12 4 L20.5 11.2 V20 H14.5 V14.5 H9.5 V20 H3.5 Z"
        fill={active ? '#F5D37A' : 'none'}
        stroke={active ? '#FCE7A8' : '#CBBBA0'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NavWorldsIcon({ active, className = 'w-6 h-6' }: IconProps & { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill={active ? '#1E4D3B' : 'none'} stroke={active ? '#FCE7A8' : '#CBBBA0'} strokeWidth="1.8" />
      <polygon
        points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6"
        fill={active ? '#2DD4BF' : '#CBBBA0'}
        stroke={active ? '#FCE7A8' : 'none'}
        strokeWidth="1"
      />
    </svg>
  );
}

export function NavMissionsIcon({ active, className = 'w-6 h-6' }: IconProps & { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M6 4.5 H18 V19.5 L12 16.2 L6 19.5 Z"
        fill={active ? '#F5D37A' : 'none'}
        stroke={active ? '#FCE7A8' : '#CBBBA0'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="9" y1="9" x2="15" y2="9" stroke={active ? '#23150A' : '#CBBBA0'} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="9" y1="12.2" x2="13.5" y2="12.2" stroke={active ? '#23150A' : '#CBBBA0'} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function NavRewardsIcon({ active, className = 'w-6 h-6' }: IconProps & { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="4"
        y="9.5"
        width="16"
        height="10"
        rx="2"
        fill={active ? '#D4A843' : 'none'}
        stroke={active ? '#FCE7A8' : '#CBBBA0'}
        strokeWidth="1.8"
      />
      <path
        d="M4 10 C4 6.8 6.5 5.2 12 5.2 C17.5 5.2 20 6.8 20 10"
        fill={active ? '#F5D37A' : 'none'}
        stroke={active ? '#FCE7A8' : '#CBBBA0'}
        strokeWidth="1.8"
      />
      <circle cx="12" cy="13" r="1.6" fill={active ? '#23150A' : '#CBBBA0'} />
    </svg>
  );
}

export function NavProfileIcon({ active, className = 'w-6 h-6' }: IconProps & { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="8.5"
        r="3.8"
        fill={active ? '#F5D37A' : 'none'}
        stroke={active ? '#FCE7A8' : '#CBBBA0'}
        strokeWidth="1.8"
      />
      <path
        d="M5 19.5 C5.6 15.8 8.4 14 12 14 C15.6 14 18.4 15.8 19 19.5"
        fill={active ? '#2DD4BF' : 'none'}
        stroke={active ? '#FCE7A8' : '#CBBBA0'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

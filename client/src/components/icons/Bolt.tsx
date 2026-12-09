export function Bolt({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 180" fill="currentColor" aria-hidden="true">
      <circle cx="32" cy="28" r="25" />
      <path d="m32 9 5 14 14 5-14 5-5 14-5-14-14-5 14-5Z" fill="white" />
      <path d="M9 61h46v25L43 99v53l-11 21-11-21v-11h14v-9H21v-10h14v-9H21V99L9 86Z" />
    </svg>
  );
}

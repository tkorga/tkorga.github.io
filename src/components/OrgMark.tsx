import { logoPaths } from '@/content/logos';
import type { OrgMark as Mark } from '@/content/story';

/** 20px organization mark: the real logo when there is one, otherwise a quiet initial badge. */
export default function OrgMark({ logo, mark }: Mark) {
  if (logo) {
    return (
      <span className="grid h-5 w-5 shrink-0 place-items-center text-ink" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d={logoPaths[logo]} />
        </svg>
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-hairline text-[10px] font-semibold leading-none text-graphite"
    >
      {mark}
    </span>
  );
}

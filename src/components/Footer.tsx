import { site } from '@/config/site';

export default function Footer() {
  return (
    <footer className="relative pb-[max(20px,env(safe-area-inset-bottom))]">
      <div className="frame">
        <p className="border-t border-hairline pt-4 text-center text-[12px] text-stone">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

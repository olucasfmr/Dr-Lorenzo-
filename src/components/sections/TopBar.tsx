import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";

export function TopBar() {
  return (
    <div className="bg-blush text-[0.72rem] text-ink/75">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 lg:px-10">
        <div className="flex items-center gap-6">
          <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-cocoa">
            <Icon name="whatsapp" className="size-3.5" />
            {site.doctor.phoneDisplay}
          </a>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Icon name="pin" className="size-3.5" />
            {site.doctor.city}
          </span>
        </div>
        <a href={site.doctor.instagram} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-cocoa">
          <Icon name="instagram" className="size-3.5" />
          {site.doctor.instagramHandle}
        </a>
      </div>
    </div>
  );
}

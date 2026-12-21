import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/placeholders";
import { EnquiryForm } from "./EnquiryForm";
import { Icon } from "./Icons";

const ICON_LINK = "flex size-10 items-center justify-center rounded-sm text-cream";

export function Contact() {
  const { email, instagramHandle, instagramUrl, linkedinUrl, services } = site.contact;
  const emailHref = isPlaceholder(email) ? undefined : `mailto:${email}`;
  const instagramHref = isPlaceholder(instagramUrl) ? undefined : instagramUrl;

  return (
    <section id="contact" className="bg-oxblood">
      <div aria-hidden="true" className="h-5 bg-checker" />
      <div className="section-shell grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center gap-6 lg:col-span-5">
          <div className="flex size-64 flex-col items-center justify-center gap-2 rounded-full border-8 border-dashed border-pink bg-cream">
            <h2 className="text-center font-script text-[40px] leading-tight">
              Let’s
              <br />
              connect
            </h2>
            <div className="flex gap-4">
              <a href={instagramHref} aria-label="Instagram" className={`${ICON_LINK} bg-oxblood`}>
                <Icon name="camera" />
              </a>
              <a href={linkedinUrl} aria-label="LinkedIn" className={`${ICON_LINK} bg-mauve`}>
                <Icon name="linkedin" />
              </a>
              <a href={emailHref} aria-label="Email" className={`${ICON_LINK} bg-rose`}>
                <Icon name="mail" />
              </a>
            </div>
          </div>
          <div className="w-full max-w-sm rounded-sm bg-cream p-6">
            <p className="script-md mb-1 text-rose">Info:</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-2 text-xs leading-[18px] wrap-anywhere">
              <dt className="uppercase">Email:</dt>
              <dd>{email}</dd>
              <dt className="uppercase">Instagram:</dt>
              <dd>{instagramHandle}</dd>
              <dt className="uppercase">Services:</dt>
              <dd>{services}</dd>
            </dl>
          </div>
        </div>
        <EnquiryForm />
      </div>
      <div aria-hidden="true" className="h-5 bg-checker" />
      <p className="bg-pink px-6 py-6 text-center text-xs">© {new Date().getFullYear()} {site.name}</p>
    </section>
  );
}

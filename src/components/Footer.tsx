import Link from "next/link";

const links = [
  { name: "Donate", href: "/#donate" },
  { name: "Stories", href: "/#stories" },
  { name: "Campaigns", href: "/#campaigns" },
  { name: "Volunteer", href: "/volunteer" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container w-full">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="md:col-span-2">
          <div className="text-headline-md font-headline-md text-primary mb-4">CompassionGlobal</div>
          <p className="text-body-md font-body-md text-on-surface opacity-80 max-w-md">
            © 2024 CompassionGlobal. A demonstration project: the organization, its figures and its campaigns are examples.
          </p>
        </div>
        <div className="md:col-span-2 flex flex-wrap gap-8 md:justify-end">
          {links.map((link) => (
            <Link key={link.name} className="text-label-md font-label-md text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors duration-300" href={link.href}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

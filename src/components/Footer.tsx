import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container dark:bg-inverse-surface full-width mt-stack-lg transition-colors duration-300">
      <div className="max-w-container-max mx-auto px-margin-desktop py-stack-lg grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="col-span-1 md:col-span-1">
          <div className="text-headline-md font-headline-md text-primary dark:text-primary-fixed mb-4">CompassionGlobal</div>
          <p className="text-body-md font-body-md text-on-surface dark:text-inverse-on-surface opacity-80">
            © 2024 CompassionGlobal. All rights reserved. Transparency and impact first.
          </p>
        </div>
        <div className="col-span-1 md:col-span-3 flex flex-wrap gap-8 md:justify-end">
          <Link className="text-label-md font-label-md text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed underline underline-offset-4 transition-colors duration-300" href="#">Privacy Policy</Link>
          <Link className="text-label-md font-label-md text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed underline underline-offset-4 transition-colors duration-300" href="#">Financial Reports</Link>
          <Link className="text-label-md font-label-md text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed underline underline-offset-4 transition-colors duration-300" href="#">Careers</Link>
          <Link className="text-label-md font-label-md text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed underline underline-offset-4 transition-colors duration-300" href="#">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
}

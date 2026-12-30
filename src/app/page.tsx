"use client";
import { useState } from "react";
import QRCode from "react-qr-code";

// name@bank, for example 9876543210@ybl
const UPI_ID = /^[\w.-]{2,256}@[a-zA-Z][a-zA-Z0-9]{1,63}$/;

export default function Home() {
  const [donationAmount, setDonationAmount] = useState("25");
  const [showQR, setShowQR] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [campaign, setCampaign] = useState("");
  const upiIdIsValid = UPI_ID.test(upiId.trim());
  const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=NGO%20Donation&am=${encodeURIComponent(donationAmount)}&cu=INR${campaign ? `&tn=${encodeURIComponent(campaign)}` : ""}`;

  const support = (name: string) => {
    setCampaign(name);
    document.getElementById("donate")?.scrollIntoView({ block: "center" });
  };

  return (<>
{/*  Feature 1: Hero & Donation Section  */}
<section className="relative min-h-[min(921px,calc(100svh-5rem))] flex items-center py-stack-lg overflow-hidden">
{/*  Background Image  */}
<div className="absolute inset-0 z-0">
<div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-transparent z-10"></div>
<img alt="Hopeful community" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDOi4o9lv8nBtaqdijjafwdAy1hS9fdWTHhp9zvpm27YcSWFLx-rd9AxG5OKOmugSxcw0UZFvA1TBCcQPw1HCG2ZoF4P5z0IF_FD54P4uJtP5hCPPBSw93C1fMAwuW0AmhD-03lGxDrGZO02CWv6ijtLbOnEjhBmtlWnp0DBBb_7V-G_t3Qs0virlRmwjrtjI4Z4gkhwzAq2iXE7oisWoJLSXMDEFEDRczI-Ce57HJcZ1wx1vzDjGpVThgX0jKgUe9MZG7bh8jns_N"/>
</div>
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full z-10 relative grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
{/*  Hero Content  */}
<div className="lg:col-span-6 space-y-stack-md py-12">
<div className="inline-flex items-center gap-2 bg-primary-container/10 px-4 py-2 rounded-full border border-primary/20 backdrop-blur-sm">
<span className="material-symbols-outlined text-primary text-sm">campaign</span>
<span className="text-primary text-label-md font-label-md uppercase tracking-wider">Urgent: Clean Water Initiative</span>
</div>
<h1 className="text-headline-xl-mobile md:text-headline-xl font-headline-xl-mobile md:font-headline-xl text-on-background">
                        Transparency and impact first. Transform a life today.
                    </h1>
<p className="text-body-lg font-body-lg text-on-surface-variant max-w-lg">
                        We believe in hopeful professionalism. Your contribution directly funds high-impact, transparent projects that empower communities globally.
                    </p>
</div>
{/*  Donation Card Widget  */}
<div id="donate" className="lg:col-span-5 lg:col-start-8 relative scroll-mt-24">
<div className="bg-surface/95 backdrop-blur-xl rounded-xl p-8 shadow-ambient border border-outline-variant relative">
<div className="absolute top-0 left-0 w-full h-2 bg-primary rounded-t-xl"></div>
<h2 className="text-headline-md font-headline-md mb-6">Make an Impact</h2>
{campaign && (
<p className="-mt-3 mb-6 flex items-center justify-between gap-3 text-body-md font-body-md text-on-surface">
<span>Supporting <strong className="text-primary">{campaign}</strong></span>
<button type="button" onClick={() => setCampaign("")} className="text-label-md font-label-md text-on-surface-variant underline underline-offset-4 cursor-pointer">Clear</button>
</p>
)}
<div className="grid grid-cols-3 gap-4 mb-6">
<button onClick={() => { setDonationAmount("25"); setShowQR(false); }} className={`donation-btn py-4 border-2 rounded-lg text-label-md font-label-md transition-all ${donationAmount === "25" ? "border-primary bg-primary/5 text-primary" : "border-outline-variant text-on-surface hover:border-primary hover:text-primary"}`}>
                                ₹25
                            </button>
<button onClick={() => { setDonationAmount("50"); setShowQR(false); }} className={`donation-btn py-4 border-2 rounded-lg text-label-md font-label-md transition-all ${donationAmount === "50" ? "border-primary bg-primary/5 text-primary" : "border-outline-variant text-on-surface hover:border-primary hover:text-primary"}`}>
                                ₹50
                            </button>
<button onClick={() => { setDonationAmount("100"); setShowQR(false); }} className={`donation-btn py-4 border-2 rounded-lg text-label-md font-label-md transition-all ${donationAmount === "100" ? "border-primary bg-primary/5 text-primary" : "border-outline-variant text-on-surface hover:border-primary hover:text-primary"}`}>
                                ₹100
                            </button>
</div>
<div className="bg-surface-container-low p-4 rounded-lg mb-8 border border-outline-variant">
<p className="text-body-md font-body-md text-on-surface flex items-start gap-3">
<span className="material-symbols-outlined text-primary mt-1">favorite</span>
<span id="impact-text">₹{donationAmount || "0"} feeds a child, providing essential nutrition and hope.</span>
</p>
</div>
<div className="space-y-4">
<input value={donationAmount} onChange={(e) => { setDonationAmount(e.target.value); setShowQR(false); }} className="w-full bg-transparent border-b border-outline-variant py-3 px-2 focus:outline-none focus:border-b-2 focus:border-primary transition-all text-body-md placeholder-outline" aria-label="Custom amount in rupees" placeholder="Custom Amount" type="number" min="1"/>

{showQR ? (
  <div className="mt-4 flex flex-col items-center bg-white p-4 rounded-xl border border-outline-variant">
    <div className="w-full">
      <label htmlFor="upi-id" className="text-xs text-on-surface-variant block mb-2 text-center">This is a demo, so nobody receives donations here. Enter your own UPI ID to see a working QR code that pays you.</label>
      <input id="upi-id" type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} autoCapitalize="none" autoComplete="off" spellCheck={false} className="w-full border-b border-outline-variant text-sm px-1 py-1 focus:outline-none focus:border-primary text-black text-center" placeholder="name@bank" />
    </div>
    {upiIdIsValid ? (
      <div className="mt-4 flex flex-col items-center">
        <QRCode value={upiUrl} size={150} />
        <p className="text-sm mt-2 text-center text-black font-medium">Scan with any UPI app to pay ₹{donationAmount} to {upiId.trim()}</p>
      </div>
    ) : (
      upiId.trim() !== "" && <p className="text-sm mt-3 text-center text-on-surface-variant">A UPI ID looks like name@bank.</p>
    )}
  </div>
) : (
<button onClick={() => { if (donationAmount && Number(donationAmount) > 0) setShowQR(true); }} className="w-full bg-primary text-on-primary py-4 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors shadow-ambient flex justify-center items-center gap-2">
                                Donate Securely <span className="material-symbols-outlined text-sm">qr_code_scanner</span>
</button>
)}
</div>
</div>
</div>
</div>
</section>
{/*  Feature 2: Impact Showcase  */}
<section id="stories" className="py-stack-lg bg-surface-container-low relative scroll-mt-20">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
{/*  Counters  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-stack-lg divide-y md:divide-y-0 md:divide-x divide-outline-variant">
<div className="text-center p-6">
<div className="text-headline-xl font-headline-xl text-primary mb-2">50k+</div>
<div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Lives Impacted</div>
</div>
<div className="text-center p-6">
<div className="text-headline-xl font-headline-xl text-primary mb-2">120+</div>
<div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Active Projects</div>
</div>
<div className="text-center p-6">
<div className="text-headline-xl font-headline-xl text-primary mb-2">₹5M+</div>
<div className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Funds Raised</div>
</div>
</div>
{/*  Story Cards  */}
<div className="text-center mb-12">
<h2 className="text-headline-lg font-headline-lg mb-4">Stories of Change</h2>
<p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">See the real human impact of your transparent contributions.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
{/*  Story 1  */}
<div className="bg-surface rounded-lg overflow-hidden shadow-ambient border border-outline-variant flex flex-col group reveal">
<div className="relative h-64 overflow-hidden">
<img alt="Education initiative" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxqK9moLNeHPgfvOpXX0DpOvqLkN9OuVTH4_KCK2eera691hfx_aqD-n225oNQI5K46JgDEt0G6BtUpTjlHPsOHo9RrDuxWxQ7maNCUY2-vAG49ImfQA2aXtJme3guDAPrbfCwU62djiT-96AnrWuvU_kuj1U9Ot-GTbyXXZWLqkJxwc45PgJg8td7_uGL2wXPxJRPg_LSCu5dDSBPf52jSymeC9MATQ4EKY7VT-J4FSWgsaTJnZqQHU1pOyriON85Y6Uqu0jNSl9e"/>
<div className="absolute top-4 left-4 bg-surface/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide">
                                Education
                            </div>
</div>
<div className="p-6 flex-grow flex flex-col">
<h3 className="text-headline-md font-headline-md mb-3">Building Futures in Kenya</h3>
<p className="text-body-md text-on-surface-variant mb-6 flex-grow">Through your support, we&apos;ve constructed three new vocational training centers, providing sustainable skills to over 500 young adults this year alone.</p>
<a className="inline-flex items-center text-primary font-bold hover:underline underline-offset-4 gap-2" href="#donate">
                                Support This Work <span className="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
{/*  Story 2  */}
<div className="bg-surface rounded-lg overflow-hidden shadow-ambient border border-outline-variant flex flex-col group reveal">
<div className="relative h-64 overflow-hidden">
<img alt="Clean water project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbLSlFsbUKdTxta88hEYs7dFhgdtMZFBfI4XyTCNK2LRbVzXs6i4UZaM0dagz1Up05Uio5IlRU2Ywr3uAYEo6enr1MFMsRogIPVcswK6ZW34_MSXdmZDBRWRD4rGTQdcYwcrNJK19XgPTrqiamd29dj5RUDUcoplucfHl5UShsSGsBgXGmuJZxWtSRTErlXJlNgS0b0IAe2vDGaYpQQZORZ1mcXZVzV08odxNQFrNdNidNrSckm7_QON4zsTjapIU92ZO2cstu_Ivh"/>
<div className="absolute top-4 left-4 bg-surface/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide">
                                Infrastructure
                            </div>
</div>
<div className="p-6 flex-grow flex flex-col">
<h3 className="text-headline-md font-headline-md mb-3">Clean Water Access Delivered</h3>
<p className="text-body-md text-on-surface-variant mb-6 flex-grow">The completion of the deep-well project has brought clean, reliable water to a community of 2,000, drastically improving health and local agriculture.</p>
<a className="inline-flex items-center text-primary font-bold hover:underline underline-offset-4 gap-2" href="#donate">
                                Support This Work <span className="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
</section>
{/*  Feature 3: Active Campaigns (Bento-ish Grid)  */}
<section id="campaigns" className="py-stack-lg bg-surface relative scroll-mt-20">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div className="flex justify-between items-end mb-12">
<div>
<h2 className="text-headline-lg font-headline-lg mb-2">Urgent Needs</h2>
<p className="text-body-lg text-on-surface-variant">Campaigns requiring immediate attention.</p>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
{/*  Campaign 1  */}
<div className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col shadow-sm hover:shadow-ambient transition-shadow reveal">
<div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
<span className="material-symbols-outlined filled">water_drop</span>
</div>
<h3 className="text-headline-md font-headline-md mb-2">Clean Water Initiative</h3>
<p className="text-body-md text-on-surface-variant mb-6 flex-grow">Providing filtration systems to rural villages.</p>
<div className="space-y-2 mt-auto">
<div className="flex justify-between text-label-md font-label-md">
<span className="text-on-surface">Raised: ₹45,000</span>
<span className="text-on-surface-variant">Goal: ₹50,000</span>
</div>
{/*  Progress Bar  */}
<div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full" style={{ width: '90%' }}></div>
</div>
</div>
<button type="button" onClick={() => support("Clean Water Initiative")} className="mt-6 w-full py-3 border-2 border-primary text-primary rounded-full text-label-md font-label-md hover:bg-primary hover:text-on-primary transition-colors">
                            Support This
                        </button>
</div>
{/*  Campaign 2  */}
<div className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col shadow-sm hover:shadow-ambient transition-shadow reveal">
<div className="w-12 h-12 bg-tertiary/10 rounded-full flex items-center justify-center mb-4 text-tertiary">
<span className="material-symbols-outlined filled">local_hospital</span>
</div>
<h3 className="text-headline-md font-headline-md mb-2">Medical Supplies Fund</h3>
<p className="text-body-md text-on-surface-variant mb-6 flex-grow">Equipping mobile clinics in underserved regions.</p>
<div className="space-y-2 mt-auto">
<div className="flex justify-between text-label-md font-label-md">
<span className="text-on-surface">Raised: ₹12,500</span>
<span className="text-on-surface-variant">Goal: ₹25,000</span>
</div>
{/*  Progress Bar  */}
<div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-tertiary rounded-full" style={{ width: '50%' }}></div>
</div>
</div>
<button type="button" onClick={() => support("Medical Supplies Fund")} className="mt-6 w-full py-3 border-2 border-primary text-primary rounded-full text-label-md font-label-md hover:bg-primary hover:text-on-primary transition-colors">
                            Support This
                        </button>
</div>
{/*  Campaign 3  */}
<div className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col shadow-sm hover:shadow-ambient transition-shadow reveal">
<div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined filled">school</span>
</div>
<h3 className="text-headline-md font-headline-md mb-2">Girls&apos; Education Fund</h3>
<p className="text-body-md text-on-surface-variant mb-6 flex-grow">Scholarships and supplies for secondary education.</p>
<div className="space-y-2 mt-auto">
<div className="flex justify-between text-label-md font-label-md">
<span className="text-on-surface">Raised: ₹8,000</span>
<span className="text-on-surface-variant">Goal: ₹40,000</span>
</div>
{/*  Progress Bar  */}
<div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full opacity-50" style={{ width: '20%' }}></div>
</div>
</div>
<button type="button" onClick={() => support("Girls' Education Fund")} className="mt-6 w-full py-3 border-2 border-primary text-primary rounded-full text-label-md font-label-md hover:bg-primary hover:text-on-primary transition-colors">
                            Support This
                        </button>
</div>
</div>
</div>
</section>
</>);
}

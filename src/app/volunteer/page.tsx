"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function Volunteer() {
  const [currentStep, setCurrentStep] = useState(1);
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Checks the fields of the step on screen before going on.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = event.currentTarget.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      `[data-step="${currentStep}"] :is(input, select, textarea)`,
    );
    for (const field of fields) {
      if (!field.reportValidity()) return;
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }
    localStorage.setItem("volunteerName", name.trim());
    setSubmitted(true);
  };

  return (<>
{/*  Hero Section  */}
<section className="relative w-full min-h-[614px] flex items-center justify-center py-stack-lg px-margin-mobile md:px-margin-desktop overflow-hidden">
<div className="absolute inset-0 z-0">
<img alt="Volunteers working together in a community garden" className="w-full h-full object-cover object-center opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJu3pKfo5VrWLHEz2bHWVFMuE548erygkTZN9fda8-taNcEeQB2c-6qadpEj1NMWOPAo4OiLOJ56XwbtAwoz2UQLvPe_cDTfA0D7xBKi2D-wTknxGkBbo3usSh_XMWlcIVdDW1WxvbVKmOBPxZJSi77d6OhnvmMwOw1wXfWFVFeFc77SanJMvVM56dXjMorrGNa8vuSfFySbNOj8o5B6bnukB_8RRSs66hyejUqq6bivAF1FXjh1lgiX66OFyZ4GU19lP_6raUjzAP"/>
<div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-transparent"></div>
</div>
<div className="relative z-10 max-w-container-max w-full grid grid-cols-1 lg:grid-cols-2 gap-gutter">
<div className="flex flex-col gap-stack-md justify-center">
<span className="text-label-md font-label-md text-primary tracking-widest uppercase">Volunteer Hub</span>
<h1 className="text-headline-xl font-headline-xl text-on-surface max-w-xl">Join our global community of change-makers.</h1>
<p className="text-body-lg font-body-lg text-on-surface-variant max-w-lg">Your time and skills can transform communities. Whether on the ground or across the digital divide, there is a vital role waiting for you.</p>
<div className="flex gap-4 mt-4">
<a className="bg-primary text-on-primary px-8 py-4 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors inline-flex items-center gap-2" href="#apply">
                            Apply Now
                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
</a>
<a className="border-2 border-primary text-primary px-8 py-4 rounded-full text-label-md font-label-md hover:bg-surface-container transition-colors" href="#openings">
                            View Roles
                        </a>
</div>
</div>
</div>
</section>
{/*  How It Works Section  */}
<section className="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface-container-low">
<div className="max-w-container-max mx-auto">
<div className="text-center mb-stack-lg max-w-2xl mx-auto">
<h2 className="text-headline-lg font-headline-lg text-on-surface mb-stack-sm">The Journey to Impact</h2>
<p className="text-body-md font-body-md text-on-surface-variant">Becoming a volunteer is a straightforward process designed to align your unique skills with the communities that need them most.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter relative">
{/*  Connecting line for desktop  */}
<div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-outline-variant/30 z-0"></div>
{/*  Step 1  */}
<div className="relative z-10 flex flex-col items-center text-center p-6 bg-surface rounded-xl ambient-shadow border border-outline-variant/20 reveal">
<div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 border-4 border-surface">
<span className="material-symbols-outlined text-[40px] text-primary" data-weight="fill">contract_edit</span>
</div>
<h3 className="text-headline-md font-headline-md text-on-surface mb-2">1. Apply</h3>
<p className="text-body-md font-body-md text-on-surface-variant">Tell us about your background, skills, and availability through our streamlined application form.</p>
</div>
{/*  Step 2  */}
<div className="relative z-10 flex flex-col items-center text-center p-6 bg-surface rounded-xl ambient-shadow border border-outline-variant/20 reveal">
<div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 border-4 border-surface">
<span className="material-symbols-outlined text-[40px] text-primary" data-weight="fill">handshake</span>
</div>
<h3 className="text-headline-md font-headline-md text-on-surface mb-2">2. Match</h3>
<p className="text-body-md font-body-md text-on-surface-variant">Our coordination team will review your profile and find the perfect project alignment for your expertise.</p>
</div>
{/*  Step 3  */}
<div className="relative z-10 flex flex-col items-center text-center p-6 bg-surface rounded-xl ambient-shadow border border-outline-variant/20 reveal">
<div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 border-4 border-surface">
<span className="material-symbols-outlined text-[40px] text-primary" data-weight="fill">public</span>
</div>
<h3 className="text-headline-md font-headline-md text-on-surface mb-2">3. Impact</h3>
<p className="text-body-md font-body-md text-on-surface-variant">Join the field or log in remotely to begin making a tangible difference in global communities.</p>
</div>
</div>
</div>
</section>
{/*  Current Openings (Bento Grid Style)  */}
<section className="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface" id="openings">
<div className="max-w-container-max mx-auto">
<div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-6">
<div className="max-w-2xl">
<h2 className="text-headline-lg font-headline-lg text-on-surface mb-stack-sm">Current Openings</h2>
<p className="text-body-md font-body-md text-on-surface-variant">We are actively seeking passionate individuals for these critical roles across our global operations.</p>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter auto-rows-[minmax(280px,auto)]">
{/*  Highlighted Role Card (Spans 2 columns)  */}
<a href="#apply" className="md:col-span-2 relative rounded-xl overflow-hidden group cursor-pointer ambient-shadow">
<img alt="A mentor helping a student on a laptop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWQxYyI2dSpCrbCD_T0YBtsDO9R4RPmCUy_xvJf3LAAmgDspvQxyLyl-bsCeiyLh7CZRpSmaaL7pcaeXxuEfcCSk3aTkCjqM8BgmOBC96kdgW8rxvYsne_Uc7MP5T8X5-WT_CmWwqp76LDF2K9F3PF_qJGFYYjltXAD_3lcA8GKFH3tRsb4ukNo8JnfX5RyIP-sKtJWF9IizXADIALmDCvry5cPy8RgsmJmekhk3OIK1CEJrtp8yGI22aXuU8ye6Ga5aZd8OP8Q-Jt"/>
<div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/40 to-transparent"></div>
<div className="absolute inset-0 p-6 flex flex-col justify-end">
<div className="flex gap-2 mb-3 flex-wrap">
<span className="bg-surface/90 backdrop-blur text-primary px-3 py-1 rounded-full text-xs font-label-md">Remote</span>
<span className="bg-surface/90 backdrop-blur text-on-surface px-3 py-1 rounded-full text-xs font-label-md">Tech</span>
</div>
<h3 className="text-headline-md font-headline-md text-surface mb-2">Digital Mentor</h3>
<p className="text-body-md font-body-md text-surface-variant line-clamp-2">Empower the next generation by teaching foundational coding and digital literacy skills to students in emerging regions.</p>
</div>
</a>
{/*  Standard Role Card  */}
<a href="#apply" className="bg-surface-container rounded-xl p-6 border border-outline-variant/30 flex flex-col justify-between hover:border-primary/50 transition-colors cursor-pointer group">
<div>
<div className="flex gap-2 mb-4 flex-wrap">
<span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-label-md">On-Site</span>
<span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-full text-xs font-label-md">Organization</span>
</div>
<h3 className="text-headline-md font-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors">Field Logistics Coordinator</h3>
<p className="text-body-md font-body-md text-on-surface-variant line-clamp-3">Manage supply chains and ensure critical resources reach communities during crisis response operations.</p>
</div>
<div className="flex items-center justify-between mt-4">
<span className="text-label-md font-label-md text-secondary">Nairobi, Kenya</span>
<span className="material-symbols-outlined text-primary">arrow_outward</span>
</div>
</a>
{/*  Standard Role Card  */}
<a href="#apply" className="bg-surface-container rounded-xl p-6 border border-outline-variant/30 flex flex-col justify-between hover:border-primary/50 transition-colors cursor-pointer group">
<div>
<div className="flex gap-2 mb-4 flex-wrap">
<span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-label-md">Hybrid</span>
<span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-full text-xs font-label-md">Communication</span>
</div>
<h3 className="text-headline-md font-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors">Community Outreach</h3>
<p className="text-body-md font-body-md text-on-surface-variant line-clamp-3">Act as the bridge between our programs and local leaders, facilitating workshops and gathering community feedback.</p>
</div>
<div className="flex items-center justify-between mt-4">
<span className="text-label-md font-label-md text-secondary">Global</span>
<span className="material-symbols-outlined text-primary">arrow_outward</span>
</div>
</a>
</div>
</div>
</section>
{/*  Application Form Section (Glassmorphism layout)  */}
<section className="py-stack-lg px-margin-mobile md:px-margin-desktop relative overflow-hidden" id="apply">
{/*  Decorative background blob  */}
<div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-fixed/30 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/4"></div>
<div className="max-w-4xl mx-auto glass-panel rounded-xl p-8 md:p-12 ambient-shadow">
<div className="text-center mb-stack-md">
<h2 className="text-headline-lg font-headline-lg text-on-surface mb-2">Volunteer Application</h2>
<p className="text-body-md font-body-md text-on-surface-variant">Begin your journey. Tell us how you&apos;d like to contribute.</p>
</div>
{/*  Form Progress Indicator  */}
<div className="flex justify-between items-center mb-stack-lg relative">
<div className="absolute left-0 right-0 h-1 bg-surface-variant top-1/2 -translate-y-1/2 z-0"></div>
<div className="absolute left-0 h-1 bg-primary top-1/2 -translate-y-1/2 z-0 transition-all duration-300" style={{ width: currentStep === 1 ? '33.3%' : currentStep === 2 ? '66.6%' : '100%' }}></div>
<div className="relative z-10 flex flex-col items-center">
<div className={`w-10 h-10 rounded-full flex items-center justify-center font-label-md text-label-md border-4 border-surface shadow-sm ${currentStep >= 1 ? 'bg-primary text-on-primary' : 'bg-surface-variant text-on-surface-variant'}`}>1</div>
<span className={`text-xs font-label-md mt-2 hidden md:block ${currentStep >= 1 ? 'text-primary' : 'text-on-surface-variant'}`}>Details</span>
</div>
<div className="relative z-10 flex flex-col items-center">
<div className={`w-10 h-10 rounded-full flex items-center justify-center font-label-md text-label-md border-4 border-surface shadow-sm transition-colors duration-300 ${currentStep >= 2 ? 'bg-primary text-on-primary' : 'bg-surface-variant text-on-surface-variant'}`}>2</div>
<span className={`text-xs font-label-md mt-2 hidden md:block ${currentStep >= 2 ? 'text-primary' : 'text-on-surface-variant'}`}>Skills</span>
</div>
<div className="relative z-10 flex flex-col items-center">
<div className={`w-10 h-10 rounded-full flex items-center justify-center font-label-md text-label-md border-4 border-surface shadow-sm transition-colors duration-300 ${currentStep >= 3 ? 'bg-primary text-on-primary' : 'bg-surface-variant text-on-surface-variant'}`}>3</div>
<span className={`text-xs font-label-md mt-2 hidden md:block ${currentStep >= 3 ? 'text-primary' : 'text-on-surface-variant'}`}>Motivation</span>
</div>
</div>
{submitted ? (
<div role="status" className="text-center space-y-4">
<h3 className="text-headline-md font-headline-md text-primary">Thank you, {name.trim().split(" ")[0]}.</h3>
<p className="text-body-md font-body-md text-on-surface-variant max-w-lg mx-auto">CompassionGlobal is a demonstration project, so your application was not sent to anyone. Only your name is saved, in this browser, to greet you on the dashboard.</p>
<Link href="/dashboard" className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors">Go to Dashboard <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span></Link>
</div>
) : (
<form className="space-y-6" id="volunteer-form" noValidate onSubmit={handleSubmit}>
{/*  Step 1: Personal Details  */}
<div data-step="1" className={currentStep === 1 ? "space-y-6 transition-opacity duration-300 block" : "hidden"}>
<h3 className="text-headline-md font-headline-md text-on-surface border-b border-outline-variant/30 pb-2">Personal Details</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="flex flex-col gap-2">
<label htmlFor="full-name" className="text-label-md font-label-md text-on-surface">Full Name</label>
<input id="full-name" name="name" autoComplete="name" required pattern=".*\S.*" title="Please enter your name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:border-b-2 px-0 py-2 text-body-md font-body-md text-on-surface placeholder-secondary focus:ring-0 transition-all" placeholder="Jane Doe" type="text"/>
</div>
<div className="flex flex-col gap-2">
<label htmlFor="email" className="text-label-md font-label-md text-on-surface">Email Address</label>
<input id="email" name="email" autoComplete="email" required className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:border-b-2 px-0 py-2 text-body-md font-body-md text-on-surface placeholder-secondary focus:ring-0 transition-all" placeholder="jane@example.com" type="email"/>
</div>
<div className="flex flex-col gap-2 md:col-span-2">
<label htmlFor="location" className="text-label-md font-label-md text-on-surface">Location (City, Country)</label>
<input id="location" name="location" required className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:border-b-2 px-0 py-2 text-body-md font-body-md text-on-surface placeholder-secondary focus:ring-0 transition-all" placeholder="e.g. London, UK" type="text"/>
</div>
</div>
<div className="flex justify-end pt-4">
<button className="bg-primary text-on-primary px-8 py-3 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2" type="submit">
                                Next Step <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</div>
</div>
{/*  Step 2: Skills & Interests  */}
<div data-step="2" className={currentStep === 2 ? "space-y-6 transition-opacity duration-300 block" : "hidden"}>
<h3 className="text-headline-md font-headline-md text-on-surface border-b border-outline-variant/30 pb-2">Skills &amp; Areas of Interest</h3>
<p className="text-body-md font-body-md text-on-surface-variant">Select all areas where you feel you can contribute.</p>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
<label className="flex items-center gap-3 p-4 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
<input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox"/>
<span className="text-label-md font-label-md text-on-surface">Education</span>
</label>
<label className="flex items-center gap-3 p-4 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
<input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox"/>
<span className="text-label-md font-label-md text-on-surface">Healthcare</span>
</label>
<label className="flex items-center gap-3 p-4 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
<input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox"/>
<span className="text-label-md font-label-md text-on-surface">Admin / Ops</span>
</label>
<label className="flex items-center gap-3 p-4 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
<input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox"/>
<span className="text-label-md font-label-md text-on-surface">Marketing</span>
</label>
<label className="flex items-center gap-3 p-4 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
<input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox"/>
<span className="text-label-md font-label-md text-on-surface">Tech / IT</span>
</label>
<label className="flex items-center gap-3 p-4 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
<input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox"/>
<span className="text-label-md font-label-md text-on-surface">Logistics</span>
</label>
</div>
<div className="flex justify-between pt-4">
<button onClick={() => setCurrentStep(1)} className="border-2 border-outline-variant text-on-surface px-8 py-3 rounded-full text-label-md font-label-md hover:bg-surface-container transition-colors" type="button">
                                Back
                            </button>
<button className="bg-primary text-on-primary px-8 py-3 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2" type="submit">
                                Next Step <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</div>
</div>
{/*  Step 3: Availability & Motivation  */}
<div data-step="3" className={currentStep === 3 ? "space-y-6 transition-opacity duration-300 block" : "hidden"}>
<h3 className="text-headline-md font-headline-md text-on-surface border-b border-outline-variant/30 pb-2">Availability &amp; Motivation</h3>
<div className="flex flex-col gap-2">
<label htmlFor="motivation" className="text-label-md font-label-md text-on-surface">Why do you want to join CompassionGlobal?</label>
<textarea id="motivation" name="motivation" required className="w-full bg-transparent border border-outline-variant rounded-lg focus:border-primary focus:ring-1 focus:ring-primary p-4 text-body-md font-body-md text-on-surface placeholder-secondary transition-all" placeholder="Share a brief note about what inspires you..." rows={4}></textarea>
</div>
<div className="flex flex-col gap-2 mt-4">
<label htmlFor="availability" className="text-label-md font-label-md text-on-surface">Weekly Availability</label>
<select id="availability" name="availability" required defaultValue="" className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:border-b-2 px-0 py-3 text-body-md font-body-md text-on-surface focus:ring-0 transition-all appearance-none cursor-pointer">
<option disabled value="">Select estimated hours...</option>
<option value="1-5">1 - 5 hours / week</option>
<option value="5-15">5 - 15 hours / week</option>
<option value="15-25">15 - 25 hours / week</option>
<option value="full">Full-time deployment</option>
</select>
</div>
<div className="flex justify-between pt-4">
<button onClick={() => setCurrentStep(2)} className="border-2 border-outline-variant text-on-surface px-8 py-3 rounded-full text-label-md font-label-md hover:bg-surface-container transition-colors" type="button">
                                Back
                            </button>
<button className="bg-primary text-on-primary px-8 py-3 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 shadow-md" type="submit">
                                Submit Application <span className="material-symbols-outlined text-[18px]">check_circle</span>
</button>
</div>
</div>
</form>
)}
</div>
</section>
</>);
}

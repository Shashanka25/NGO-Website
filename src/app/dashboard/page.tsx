"use client";
import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};
const readName = () => localStorage.getItem("volunteerName");

export default function Dashboard() {
  const savedName = useSyncExternalStore(subscribe, readName, () => null);
  const userName = savedName?.split(" ")[0] || "Volunteer";

  return (<div className="max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col gap-stack-lg">
{/*  Welcome Section  */}
<section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-stack-md bg-surface-container rounded-xl p-8 border border-outline-variant/30">
<div>
<h1 className="text-headline-xl font-headline-xl text-primary mb-2">Welcome back, {userName}!</h1>
<p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl">Your dedication continues to shape a better tomorrow. Here is a snapshot of your incredible impact journey with CompassionGlobal.</p>
<p className="text-label-md font-label-md text-on-surface-variant mt-3">The figures and tasks on this page are sample data.</p>
</div>
<div className="flex gap-4">
<div className="text-center px-6 py-4 bg-surface rounded-lg border border-outline-variant/50">
<div className="text-headline-lg font-headline-lg text-primary">142</div>
<div className="text-label-md font-label-md text-on-surface-variant">Hours Volunteered</div>
</div>
<div className="text-center px-6 py-4 bg-surface rounded-lg border border-outline-variant/50">
<div className="text-headline-lg font-headline-lg text-tertiary-container">8</div>
<div className="text-label-md font-label-md text-on-surface-variant">Lives Impacted</div>
</div>
</div>
</section>
{/*  Bento Grid Dashboard  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
{/*  Active Tasks (Span 8)  */}
<section className="md:col-span-8 flex flex-col gap-stack-md">
<div className="flex justify-between items-center border-b border-outline-variant/50 pb-2">
<h2 className="text-headline-md font-headline-md text-on-surface">Active Roles &amp; Tasks</h2>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div className="bg-surface rounded-lg p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
<div className="flex justify-between items-start mb-4 relative z-10">
<span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-md font-label-md">Digital Mentor</span>
<span className="material-symbols-outlined text-outline">laptop_mac</span>
</div>
<h3 className="text-body-lg font-body-lg font-semibold text-on-surface mb-2 relative z-10">Youth Tech Literacy Program</h3>
<p className="text-body-md font-body-md text-on-surface-variant mb-6 relative z-10">Guiding high school students through foundational coding exercises.</p>
<div className="flex gap-2 relative z-10">
<button onClick={() => alert("Curriculum portal is under construction.")} className="bg-primary text-on-primary px-4 py-2 rounded-lg text-label-md font-label-md flex-grow">Access Curriculum</button>
</div>
</div>
<div className="bg-surface rounded-lg p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
<div className="flex justify-between items-start mb-4 relative z-10">
<span className="bg-tertiary-container/10 text-tertiary-container px-3 py-1 rounded-full text-label-md font-label-md">Event Coordinator</span>
<span className="material-symbols-outlined text-outline">event</span>
</div>
<h3 className="text-body-lg font-body-lg font-semibold text-on-surface mb-2 relative z-10">Annual Clean Water Gala</h3>
<p className="text-body-md font-body-md text-on-surface-variant mb-6 relative z-10">Managing logistics for the upcoming regional fundraising event.</p>
<div className="flex gap-2 relative z-10">
<button onClick={() => alert("Checklist feature coming soon.")} className="bg-primary text-on-primary px-4 py-2 rounded-lg text-label-md font-label-md flex-grow">Review Checklist</button>
</div>
</div>
</div>
</section>
{/*  Upcoming Schedule (Span 4)  */}
<section className="md:col-span-4 flex flex-col gap-stack-md">
<div className="flex justify-between items-center border-b border-outline-variant/50 pb-2">
<h2 className="text-headline-md font-headline-md text-on-surface">Upcoming Schedule</h2>
</div>
<div className="bg-surface-container rounded-lg p-6 flex flex-col gap-4">
<div className="flex gap-4 items-start pb-4 border-b border-outline-variant/30">
<div className="flex flex-col items-center justify-center bg-surface w-14 h-14 rounded-lg border border-outline-variant text-center flex-shrink-0">
<span className="text-label-md font-label-md text-primary leading-none">OCT</span>
<span className="text-headline-md font-headline-md text-on-surface leading-none mt-1">12</span>
</div>
<div>
<h4 className="text-body-md font-body-md font-semibold text-on-surface">Mentoring Session</h4>
<p className="text-label-md font-label-md text-on-surface-variant flex items-center gap-1 mt-1"><span className="material-symbols-outlined" style={{ fontSize: '14px' }}>schedule</span> 4:00 PM - 5:30 PM (Virtual)</p>
</div>
</div>
<div className="flex gap-4 items-start pb-4 border-b border-outline-variant/30">
<div className="flex flex-col items-center justify-center bg-surface w-14 h-14 rounded-lg border border-outline-variant text-center flex-shrink-0">
<span className="text-label-md font-label-md text-primary leading-none">OCT</span>
<span className="text-headline-md font-headline-md text-on-surface leading-none mt-1">18</span>
</div>
<div>
<h4 className="text-body-md font-body-md font-semibold text-on-surface">Gala Venue Walkthrough</h4>
<p className="text-label-md font-label-md text-on-surface-variant flex items-center gap-1 mt-1"><span className="material-symbols-outlined" style={{ fontSize: '14px' }}>location_on</span> City Center Hall</p>
</div>
</div>
</div>
</section>
{/*  Milestones (Span 6)  */}
<section className="md:col-span-6 flex flex-col gap-stack-md mt-stack-sm">
<div className="flex justify-between items-center border-b border-outline-variant/50 pb-2">
<h2 className="text-headline-md font-headline-md text-on-surface">Milestones &amp; Impact</h2>
</div>
<div className="bg-surface rounded-lg border border-outline-variant p-6 h-full flex flex-col justify-center relative overflow-hidden">
<div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
<span className="material-symbols-outlined" style={{ fontSize: '200px', fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
</div>
<div className="mb-6 relative z-10">
<div className="flex justify-between items-end mb-2">
<span className="text-body-lg font-body-lg text-on-surface">Next Milestone: <strong className="text-primary">Global Guardian</strong></span>
<span className="text-label-md font-label-md text-on-surface-variant">142 / 200 Hours</span>
</div>
<div className="w-full bg-surface-variant rounded-full h-4">
<div className="bg-primary h-4 rounded-full" style={{ width: '71%' }}></div>
</div>
</div>
<div className="flex gap-4 relative z-10">
<div className="flex flex-col items-center">
<div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-2">
<span className="material-symbols-outlined" style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<span className="text-label-md font-label-md text-center">100 Hours Club</span>
</div>
<div className="flex flex-col items-center opacity-50 grayscale">
<div className="w-16 h-16 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center mb-2 border-2 border-dashed border-outline">
<span className="material-symbols-outlined" style={{ fontSize: '32px' }}>lock</span>
</div>
<span className="text-label-md font-label-md text-center">200 Hours Club</span>
</div>
</div>
</div>
</section>
{/*  Recommended Opportunities (Span 6)  */}
<section className="md:col-span-6 flex flex-col gap-stack-md mt-stack-sm">
<div className="flex justify-between items-center border-b border-outline-variant/50 pb-2">
<h2 className="text-headline-md font-headline-md text-on-surface">Recommended For You</h2>
</div>
<div className="bg-surface-container-low rounded-lg border border-outline-variant p-0 overflow-hidden flex flex-col sm:flex-row">
<div className="w-full sm:w-1/3 h-48 sm:h-auto bg-surface-variant relative">
{/*  Abstract pattern instead of image  */}
<div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, var(--color-primary) 1px, transparent 0)", backgroundSize: '16px 16px' }}></div>
<div className="absolute inset-0 flex items-center justify-center">
<span className="material-symbols-outlined text-primary/50" style={{ fontSize: '64px' }}>language</span>
</div>
</div>
<div className="w-full sm:w-2/3 p-6 flex flex-col justify-center">
<div className="flex gap-2 mb-2">
<span className="text-label-md font-label-md text-primary bg-primary/10 px-2 py-0.5 rounded">Remote</span>
<span className="text-label-md font-label-md text-tertiary-container bg-tertiary-container/10 px-2 py-0.5 rounded">Translation</span>
</div>
<h3 className="text-body-lg font-body-lg font-semibold text-on-surface mb-2">Document Translator (Spanish)</h3>
<p className="text-body-md font-body-md text-on-surface-variant mb-4 line-clamp-2">Help us translate educational materials for our new community centers in Central America.</p>
<button onClick={() => alert("Opportunity details are currently unavailable.")} className="bg-transparent border-2 border-primary text-primary px-4 py-2 rounded-lg text-label-md font-label-md self-start hover:bg-primary/5 transition-colors">View Details</button>
</div>
</div>
</section>
</div>
</div>);
}

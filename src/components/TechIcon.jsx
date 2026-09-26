import React from 'react';
import {
  Code,
  Server,
  Database,
  Cloud,
  Brain,
  Terminal,
  Layers,
  Cpu,
  GitBranch,
  Globe,
  Shield,
  Lock,
  Network,
  Workflow,
  Sparkles,
  Bot,
  Settings,
  RefreshCw,
  Search,
  Activity,
  Table
} from 'lucide-react';

/**
 * Authentic Technology Logos & Fallback Icons
 * Includes official vector paths for all specified technology stacks.
 */
export const TechIcon = ({ name, className = "w-6 h-6", color = "currentColor" }) => {
  const normalizedKey = (name || '').toLowerCase().trim();

  switch (normalizedKey) {
    case 'react':
    case 'react.js':
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none">
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case 'nextjs':
    case 'next.js':
      return (
        <svg viewBox="0 0 180 180" className={className} fill="none">
          <mask id="nextjs-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: 'alpha' }}>
            <circle cx="90" cy="90" r="90" fill="black" />
          </mask>
          <g mask="url(#nextjs-mask)">
            <circle cx="90" cy="90" r="90" fill="white" />
            <path d="M149.508 157.438L69.147 54H54V125.979H66.9791V69.3837L139.999 164.845C143.333 162.614 146.509 160.141 149.508 157.438Z" fill="black" />
            <rect x="115" y="54" width="13" height="72" fill="black" />
          </g>
        </svg>
      );

    case 'tailwind':
    case 'tailwind css':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#38BDF8">
          <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
        </svg>
      );

    case 'javascript':
    case 'js':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path d="M6.5 18.5l2.2-.4c.3.7.8 1.1 1.6 1.1.8 0 1.3-.4 1.3-1.4v-6.9h2.3v7c0 2-1.2 3.1-3.4 3.1-1.8 0-3.1-.9-3.8-2.5zm11.2-.4c.5.8 1.2 1.3 2.3 1.3 1 0 1.6-.5 1.6-1.2 0-.8-.7-1.1-1.9-1.6-1.8-.7-3-1.6-3-3.4 0-1.7 1.3-3 3.3-3 1.4 0 2.5.5 3.3 1.8l-1.8 1.2c-.4-.7-.9-1-1.5-1-.7 0-1.1.4-1.1.9 0 .6.5.9 1.6 1.4 2 .8 3.3 1.6 3.3 3.6 0 2.1-1.6 3.2-3.8 3.2-2.1 0-3.5-1-4.2-2.7l2.2-1.5z" fill="#000000" />
        </svg>
      );

    case 'typescript':
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path d="M12.5 13.5v7h-2.2v-7H7.8V11.7h7.2v1.8h-2.5zm3.8 5.6c.6.6 1.4 1 2.4 1 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.3-2-1.8-1.8-.7-2.9-1.5-2.9-3.2 0-1.7 1.4-3 3.4-3 1.4 0 2.4.5 3.1 1.5l-1.6 1.3c-.4-.6-.9-.9-1.5-.9-.7 0-1.1.4-1.1.9 0 .6.5.9 1.6 1.4 2 .8 3.2 1.6 3.2 3.5 0 2.1-1.6 3.2-3.9 3.2-2 0-3.3-.9-4-2.4l1.8-1.3z" fill="#FFFFFF" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#3776AB" d="M63.8 5.5c-15.3 0-25.7 6.7-25.7 19.6v14.4h26.4v3.7H25.3c-14.7 0-25.3 8.7-25.3 25.3 0 16.5 10.6 25.3 25.3 25.3h7.4v-11.8c0-8.8 7.6-16.1 16.4-16.1h25.4c7.4 0 13.3-6.1 13.3-13.6V25.1c0-12.9-10.4-19.6-24-19.6zm-13.4 8.7a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z" />
          <path fill="#FFD43B" d="M64.2 122.5c15.3 0 25.7-6.7 25.7-19.6V88.5H63.5v-3.7h39.2c14.7 0 25.3-8.7 25.3-25.3 0-16.5-10.6-25.3-25.3-25.3h-7.4v11.8c0 8.8-7.6 16.1-16.4 16.1H53.9c-7.4 0-13.3 6.1-13.3 13.6v22.2c0 12.9 10.4 19.6 23.6 19.6zm13.4-8.7a4.6 4.6 0 1 1 0-9.2 4.6 4.6 0 0 1 0 9.2z" />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8.8 19.5c2.9.2 5.5-.3 7.8-1.2.4.6 1 1 1.7 1.2-3.1 1.5-6.6 1.7-10.1.7.2-.2.4-.4.6-.7z" fill="#E76F00" />
          <path d="M7.7 17.2c2.4.2 4.8-.1 7.2-.9.3.5.7.8 1.2 1-3 1.3-6.2 1.4-9.2.6.2-.2.5-.5.8-.7z" fill="#5382A1" />
          <path d="M12.3 11.2c.8.9.4 1.7-.5 2.5-1.1.9-2.5 1.5-3.8 2.2-.4.2-.7.6-.8 1-.3.8-.4 1.6-.2 2.5-2.2-.8-3.4-2.5-3-4.5.3-1.6 1.5-2.7 2.8-3.7 1.4-1.1 2.8-2.2 3.8-3.6 1.2 1.6 1.8 3.5 1.7 6.1z" fill="#E76F00" />
          <path d="M14.5 9.3c.7 1.2.9 2.5.6 3.8-.3 1.1-.9 2-1.8 2.8-.2.2-.4.4-.6.6 1.4-.4 2.6-1.1 3.5-2.1.8-1 1.1-2.2.9-3.4-.2-.8-.6-1.5-1.1-2.1-.5.1-1 .3-1.5.4z" fill="#5382A1" />
        </svg>
      );

    case 'cpp':
    case 'c++':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#00599C" d="M117.8 59.5h-8.5V51h-5.7v8.5H95.1v5.7h8.5v8.5h5.7v-8.5h8.5v-5.7zm-28.5 0h-8.5V51H75v8.5h-8.5v5.7H75v8.5h5.7v-8.5h8.5v-5.7zM49.2 18.5c-25 0-45.3 20.3-45.3 45.3s20.3 45.3 45.3 45.3c18.5 0 34.4-11.2 41.3-27.1H74.3c-5.1 9.4-15 15.8-25.1 15.8-18.7 0-34-15.3-34-34s15.3-34 34-34c10.1 0 20 6.4 25.1 15.8h16.2c-6.9-15.9-22.8-27.1-41.3-27.1z" />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#A8B9CC" d="M64 10.3c-29.6 0-53.7 24.1-53.7 53.7s24.1 53.7 53.7 53.7c22.5 0 41.9-13.8 50.1-33.3H94.9c-6.3 11.5-18.5 19.3-30.9 19.3-21.9 0-39.7-17.8-39.7-39.7s17.8-39.7 39.7-39.7c12.4 0 24.6 7.8 30.9 19.3h19.2C105.9 24.1 86.5 10.3 64 10.3z" />
          <path fill="#283593" d="M64 24.3c-21.9 0-39.7 17.8-39.7 39.7s17.8 39.7 39.7 39.7c12.4 0 24.6-7.8 30.9-19.3h19.2C105.9 24.1 86.5 10.3 64 10.3V24.3z" opacity="0.2" />
        </svg>
      );

    case 'nodejs':
    case 'node.js':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#339933" d="M64 8.7L12 38.6v60.1L64 128l52-29.3V38.6L64 8.7zm38.5 81.9L64 112.5 25.5 90.6V46.7L64 24.8l38.5 21.9v43.9z" />
          <path fill="#539E43" d="M64 36.8L35.5 53.2v32.6L64 102.2l28.5-16.4V53.2L64 36.8zm17.3 43.1L64 90.1l-17.3-10.2V60.7L64 50.5l17.3 10.2v19.2z" />
        </svg>
      );

    case 'express':
    case 'express.js':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#FFFFFF" d="M37 94.7c-17.6 0-32-14.4-32-32s14.4-32 32-32c9.5 0 18.2 4.2 24.1 11l-8.2 8.2c-4-4.6-9.8-7.5-16-7.5-11.2 0-20.3 9.1-20.3 20.3s9.1 20.3 20.3 20.3c6.2 0 12-2.9 16-7.5l8.2 8.2c-5.9 6.8-14.6 11-24.1 11zm51.4-2.7L68 62.7 87.7 34h15L82.1 62.7l21.3 29.3h-15z" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <circle cx="64" cy="64" r="64" fill="#009688" />
          <path fill="#FFFFFF" d="M68.5 24L38 68.6h22.9L55.8 104l34.2-46.6H66.2z" />
        </svg>
      );

    case 'postgresql':
    case 'postgres':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#336791" d="M64 12c-29.2 0-51.5 22.8-51.5 52 0 28.5 21.8 51.2 50.8 51.9.4.1.7.1 1.1.1 28.9 0 51.6-22.9 51.6-52S93.2 12 64 12zm25.9 44.9c-.3.4-.6.8-1 1.2-.5-1.1-.9-2.3-1.4-3.5 1.1.8 2.1 1.7 2.4 2.3zm-15.6-26.6c4.5 1.5 8.6 3.9 12.2 7.1-1.3 2.1-3 4-5 5.7-2.3-4.5-5.3-8.8-9-12.8h1.8zM42.2 41c1.8-.7 3.7-1.3 5.7-1.8 1.4 3.7 2.5 7.6 3.2 11.6-3.8-.4-7.5-1.4-11-2.9 1.1-2.6 2.5-5 4.1-6.9zm-4.7 9.8c3.9 1.7 8.2 2.8 12.6 3.3.4 3.9.4 7.9 0 11.8-4.4.5-8.7 1.6-12.6 3.3v-18.4zm4.7 24.3c-1.6-1.9-3-4.3-4.1-6.9 3.5-1.5 7.2-2.5 11-2.9-.7 4-1.8 7.9-3.2 11.6-2-.5-3.9-1.1-5.7-1.8zm11.3 11.9c-4.5-1.5-8.6-3.9-12.2-7.1 1.3-2.1 3-4 5-5.7 2.3 4.5 5.3 8.8 9 12.8h-1.8zm23.6-7.1c-3.6 3.2-7.7 5.6-12.2 7.1h-1.8c3.7-4 6.7-8.3 9-12.8 2 1.7 3.7 3.6 5 5.7zm11.4-16.1c-3.9-1.7-8.2-2.8-12.6-3.3-.4-3.9-.4-7.9 0-11.8 4.4-.5 8.7-1.6 12.6-3.3v18.4zm-4.7-24.3c1.6 1.9 3 4.3 4.1 6.9-3.5 1.5-7.2 2.5-11 2.9.7-4 1.8-7.9 3.2-11.6 2 .5 3.9 1.1 5.7 1.8zm-11.3-11.9c4.5 1.5 8.6 3.9 12.2 7.1-1.3 2.1-3 4-5 5.7-2.3-4.5-5.3-8.8-9-12.8h1.8z" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#47A248" d="M64 2.8c-2.4 2.8-17.5 22.3-18.1 48.7-.7 28.5 15.3 48.3 18.1 67.7 2.8-19.4 18.8-39.2 18.1-67.7-.6-26.4-15.7-45.9-18.1-48.7z" />
          <path fill="#499D4A" d="M64 2.8v116.4c2.8-19.4 18.8-39.2 18.1-67.7-.6-26.4-15.7-45.9-18.1-48.7z" />
          <path fill="#3FA037" d="M64 125.2c-.4 0-.8-.1-1.1-.3-1-1-1.5-3.5-1.5-5.6V63.9c0-1.7.5-3.3 1.5-4.4 1-1 2.3-1.6 3.8-1.6 1.4 0 2.8.6 3.8 1.6 1 1.1 1.5 2.7 1.5 4.4v55.4c0 2.1-.5 4.6-1.5 5.6-.4.2-.7.3-1.1.3h-6.9z" opacity="0.3" />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#FFA000" d="M19.9 87.5L38.2 13.9c.5-2.1 3.2-2.7 4.5-1.1l14.4 17.5-37.2 57.2z" />
          <path fill="#F57C00" d="M64.6 44.5L50.2 17.8c-.9-1.7-3.4-1.7-4.3 0L19.9 87.5 64.6 44.5z" />
          <path fill="#FFCA28" d="M72.2 41.2l35.9 46.3-43.5-43-4.7 4.7 12.3-8z" />
          <path fill="#FFA000" d="M108.1 87.5L91.4 34.2c-.6-2-3.3-2.5-4.6-.9L19.9 87.5l42.6 24c1.1.6 2.4.6 3.5 0l42.1-24z" />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#2496ED" d="M121.7 54.4c-1.3-.9-5.7-3.1-13.6-1.6-1.4-6.8-5.7-11.8-11.5-14.7l-2.4 3.9c4.9 2.5 8.6 6.8 9.9 12.7-3.5 1.5-7.3 2.1-11.3 1.9H6.3C2.8 56.6 0 59.4 0 62.9c0 14.8 5.6 27.6 15.7 36.9 10.9 10 25.1 15.5 40 15.5 35.8 0 65.5-25.1 72.1-59.4 0-.4.1-.7.1-1.1-.3-.1-3.9-.3-6.2-.4zM47.7 27.2H35.4v12.3h12.3V27.2zm16.5 0H51.9v12.3h12.3V27.2zm-33 16.5H18.9v12.3h12.3V43.7zm16.5 0H35.4v12.3h12.3V43.7zm16.5 0H51.9v12.3h12.3V43.7zm16.5 0H68.4v12.3h12.3V43.7z" />
        </svg>
      );

    case 'linux':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#000000" d="M64 12c-15.6 0-24 13.5-24 28.5 0 9.8 3.5 21.6 7.6 29.5-6.5 7.8-17.6 21.3-17.6 38 0 7.8 8.7 12 18 12 4.4 0 9.5-1 14.7-2.6 6.4 1.7 13.8 2.6 21.3 2.6s14.9-.9 21.3-2.6c5.2 1.6 10.3 2.6 14.7 2.6 9.3 0 18-4.2 18-12 0-16.7-11.1-30.2-17.6-38 4.1-7.9 7.6-19.7 7.6-29.5C88 25.5 79.6 12 64 12z" />
          <path fill="#FFA500" d="M57 48c0 4.4-2.2 8-5 8s-5-3.6-5-8 2.2-8 5-8 5 3.6 5 8zm26 0c0 4.4-2.2 8-5 8s-5-3.6-5-8 2.2-8 5-8 5 3.6 5 8z" />
          <path fill="#FFA500" d="M64 56c-6.6 0-12 4.5-12 10s5.4 10 12 10 12-4.5 12-10-5.4-10-12-10z" />
          <circle cx="53" cy="48" r="3" fill="#FFFFFF" />
          <circle cx="75" cy="48" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#F05032" d="M124.6 56.4L71.6 3.4c-4.5-4.5-11.9-4.5-16.4 0L3.4 55.2c-4.5 4.5-4.5 11.9 0 16.4l53 53c4.5 4.5 11.9 4.5 16.4 0l51.8-51.8c4.5-4.5 4.5-11.9 0-16.4z" />
          <path fill="#FFFFFF" d="M72.9 66.4V48.1c1.8-1 3-3 3-5.2 0-3.3-2.7-6-6-6s-6 2.7-6 6c0 2.2 1.2 4.1 3 5.2v18.3c-1.8 1-3 3-3 5.2 0 2.2 1.2 4.1 3 5.2v14.4c-.9.5-1.7 1.3-2.2 2.2L49.1 72.8c.2-.6.4-1.3.4-2 0-3.3-2.7-6-6-6s-6 2.7-6 6c0 3.3 2.7 6 6 6 .8 0 1.6-.2 2.3-.5l15.5 15.5c-.5 1-.8 2.1-.8 3.3 0 3.9 3.1 7 7 7s7-3.1 7-7c0-2.3-1.1-4.3-2.8-5.5V71.6c1.8-1 3-3 3-5.2zm-3-26.5c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3zm-26.4 39c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm26.4 25.8c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm0-32.3c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M24 22.525H0l12-21.05 12 21.05z" />
        </svg>
      );

    case 'html5':
    case 'html':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#E34F26" d="M19.4 116.5L9.3 3.5h109.4l-10.1 113-44.6 12.3-44.6-12.3z" />
          <path fill="#EF652A" d="M64 118.3l36.5-10.1 8.5-95.4H64v105.5z" />
          <path fill="#EBEBEB" d="M64 51.5H45.7l-1.3-14.7H64V23.7H29.1l3.8 42.6H64v-14.8zm0 37.8l-.2.1-15.5-4.2-1-11.2H32.4l1.9 22.2 29.7 8.2V89.3z" />
          <path fill="#FFFFFF" d="M64 51.5h18.3l-1.7 19.3L64 75.2v14.1l29.8-8.2 3.8-44.3H64v14.7zm0-27.8h34.9l-1.3 14.8H64V23.7z" />
        </svg>
      );

    case 'css3':
    case 'css':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#1572B6" d="M19.4 116.5L9.3 3.5h109.4l-10.1 113-44.6 12.3-44.6-12.3z" />
          <path fill="#33A9DC" d="M64 118.3l36.5-10.1 8.5-95.4H64v105.5z" />
          <path fill="#EBEBEB" d="M64 51.5H45.7l-1.3-14.7H64V23.7H29.1l3.8 42.6H64v-14.8zm0 37.8l-.2.1-15.5-4.2-1-11.2H32.4l1.9 22.2 29.7 8.2V89.3z" />
          <path fill="#FFFFFF" d="M64 51.5h18.3l-1.7 19.3L64 75.2v14.1l29.8-8.2 3.8-44.3H64v14.7zm0-27.8h34.9l-1.3 14.8H64V23.7z" />
        </svg>
      );

    case 'redux':
      return (
        <svg viewBox="0 0 128 128" className={className}>
          <path fill="#764ABC" d="M86.8 35.8c-1.6-4.6-4.6-8.5-8.6-11.3-4-2.8-8.8-4.2-13.7-4-6.3.3-12.2 3.2-16.3 8-4.1 4.8-6.1 11.1-5.6 17.4.4 5.3 2.7 10.3 6.6 13.9 3.8 3.7 9 5.8 14.3 6 4.9.1 9.7-1.3 13.7-4 4-2.8 7-6.7 8.6-11.3 1.6-4.8 1.8-10 .7-14.7zm-22.3 21c-3.1 0-6.1-1.3-8.2-3.5-2.2-2.2-3.3-5.2-3.3-8.3 0-3.1 1.2-6.1 3.3-8.3 2.2-2.2 5.1-3.4 8.2-3.4s6.1 1.2 8.2 3.4c2.2 2.2 3.3 5.2 3.3 8.3 0 3.1-1.2 6.1-3.3 8.3-2.1 2.2-5.1 3.5-8.2 3.5z" />
          <path fill="#764ABC" d="M64.5 73.1c-5.3-.2-10.5-2.3-14.3-6-3.9-3.6-6.2-8.6-6.6-13.9-.5-6.3 1.5-12.6 5.6-17.4 4.1-4.8 10-7.7 16.3-8 4.9-.2 9.7 1.2 13.7 4 4 2.8 7 6.7 8.6 11.3 1.1 4.7.9 9.9-.7 14.7-1.6 4.6-4.6 8.5-8.6 11.3-4 2.7-8.8 4.1-14 4z" opacity="0.3" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M12 12v6" />
        </svg>
      );

    // Conceptual & architectural icons
    case 'api':
    case 'rest':
    case 'rest apis':
    case 'api architecture':
    case 'api design':
      return <Network className={className} />;

    case 'websocket':
    case 'websockets':
      return <Activity className={className} />;

    case 'shield':
    case 'authentication':
      return <Shield className={className} />;

    case 'lock':
    case 'authorization':
      return <Lock className={className} />;

    case 'brain':
    case 'machine learning fundamentals':
    case 'ai systems':
      return <Brain className={className} />;

    case 'sparkles':
    case 'llm apis':
      return <Sparkles className={className} />;

    case 'ai':
    case 'generative ai':
      return <Bot className={className} />;

    case 'search':
    case 'rag fundamentals':
      return <Search className={className} />;

    case 'robot':
    case 'ai-powered applications':
      return <Bot className={className} />;

    case 'algo':
    case 'data structures & algorithms':
      return <Workflow className={className} />;

    case 'oop':
    case 'object-oriented programming':
      return <Layers className={className} />;

    case 'network':
    case 'computer networks':
    case 'networking fundamentals':
      return <Globe className={className} />;

    case 'os':
    case 'operating systems':
      return <Cpu className={className} />;

    case 'system':
    case 'system design':
    case 'software architecture':
      return <Server className={className} />;

    case 'database':
    case 'dbms':
    case 'database design':
      return <Database className={className} />;

    case 'table':
    case 'data modeling':
      return <Table className={className} />;

    case 'cloud':
    case 'cloud deployment':
      return <Cloud className={className} />;

    case 'refresh':
    case 'ci/cd fundamentals':
      return <RefreshCw className={className} />;

    case 'settings':
    case 'environment configuration':
      return <Settings className={className} />;

    case 'responsive':
    case 'responsive web development':
      return <Layers className={className} />;

    default:
      return <Code className={className} />;
  }
};

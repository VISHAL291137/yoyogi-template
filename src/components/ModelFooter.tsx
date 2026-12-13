import { useState } from 'react';
import {
  Share2,
  Copy,
  Check,
  Send,
  MessageCircle,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink
} from 'lucide-react';
import { ModelInfo } from '../types';

interface ModelFooterProps {
  modelInfo: ModelInfo;
}

export default function ModelFooter({ modelInfo }: ModelFooterProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return 'https://yogi-model.com';
  };

  const shareTitle = `${modelInfo.name} · Official Model Portfolio & Digital Comp Card`;
  const shareText = `Discover ${modelInfo.name}'s high-fashion editorial spreads, runway lookbooks, and comp card specifications represented by ${modelInfo.agency}.`;

  const handleCopyLink = async () => {
    try {
      const url = getShareUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        // Fallback for older browsers / iframe permissions
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch (err) {
      console.error('Failed to copy share link:', err);
    }
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: url,
        });
      } catch (err) {
        // User cancelled or share failed, fallback to copy
        if ((err as Error).name !== 'AbortError') {
          handleCopyLink();
        }
      }
    } else {
      handleCopyLink();
    }
  };

  const url = encodeURIComponent(getShareUrl());
  const encodedText = encodeURIComponent(`${shareTitle}\n${shareText}`);

  const shareLinks = [
    {
      id: 'share-x',
      name: 'X (Twitter)',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${url}`,
      hoverBg: 'hover:bg-neutral-800 hover:text-white',
    },
    {
      id: 'share-whatsapp',
      name: 'WhatsApp',
      icon: MessageCircle,
      url: `https://api.whatsapp.com/send?text=${encodedText}%20${url}`,
      hoverBg: 'hover:bg-emerald-950/80 hover:text-emerald-400 hover:border-emerald-700/50',
    },
    {
      id: 'share-linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      hoverBg: 'hover:bg-sky-950/80 hover:text-sky-400 hover:border-sky-700/50',
    },
    {
      id: 'share-email',
      name: 'Email Inquiry',
      icon: Mail,
      url: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareText}\n\nView Profile: ${getShareUrl()}`)}`,
      hoverBg: 'hover:bg-[#CD7F63]/20 hover:text-[#CD7F63] hover:border-[#CD7F63]/50',
    },
  ];

  return (
    <footer
      id="site-footer"
      className="w-full bg-[#141414] text-[#FAF7F2] border-t border-neutral-800 py-16 sm:py-20 font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20">
        {/* Social Share & Spread Section */}
        <div
          id="social-share-card"
          className="mb-16 bg-[#1A1A1A] border border-neutral-800/90 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#CD7F63]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2 text-[#CD7F63] text-xs font-semibold uppercase tracking-[0.25em]">
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Profile & Portfolio</span>
              </div>
              <h3
                className="text-2xl sm:text-3xl font-normal text-[#FAF7F2]"
                style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
              >
                Share {modelInfo.name}&apos;s Digital Lookbook
              </h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Send this portfolio directly to casting directors, fashion houses, stylists, or social networks.
              </p>
            </div>

            {/* Sharing Action Controls */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              {/* Copy Clipboard Link Button */}
              <button
                type="button"
                id="btn-copy-profile-link"
                onClick={handleCopyLink}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
                  copied
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-950/50'
                    : 'bg-[#222222] hover:bg-[#2A2A2A] border-neutral-700 text-[#FAF7F2] hover:border-neutral-500'
                }`}
                title="Copy shareable link to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 animate-in zoom-in-50 duration-150" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#CD7F63]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              {/* Direct Social Share Buttons */}
              <div className="flex items-center gap-2">
                {shareLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      id={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2.5 rounded-xl bg-[#222222] border border-neutral-700 text-neutral-300 transition-all duration-200 flex items-center justify-center ${item.hoverBg}`}
                      title={`Share on ${item.name}`}
                      aria-label={`Share on ${item.name}`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}

                {/* Native Device Share (Mobile / Web Share API) */}
                {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                  <button
                    type="button"
                    id="btn-native-share"
                    onClick={handleNativeShare}
                    className="p-2.5 rounded-xl bg-[#CD7F63]/10 hover:bg-[#CD7F63]/25 border border-[#CD7F63]/40 text-[#CD7F63] hover:text-[#E09880] transition-all duration-200 flex items-center justify-center cursor-pointer"
                    title="Share via device options"
                    aria-label="Share via device options"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-16 mb-14">
          {/* Column 1: Model & Agency */}
          <div className="md:col-span-2 space-y-4">
            <div className="text-3xl sm:text-4xl font-black tracking-tighter uppercase text-[#FAF7F2]">
              {modelInfo.name}
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed font-light">
              High-fashion international model represented across Paris, Milan, and New York. Available for runway, editorial spreads, and brand campaigns.
            </p>
            <div className="inline-block border border-[#CD7F63] px-3.5 py-1 rounded-full text-[10px] text-[#CD7F63] tracking-[0.25em] uppercase font-medium">
              {modelInfo.agency}
            </div>
          </div>

          {/* Column 2: Placements */}
          <div className="space-y-3 text-xs tracking-wider">
            <div className="font-semibold uppercase text-neutral-200 tracking-[0.25em] text-[11px] mb-4">
              Agencies & Offices
            </div>
            <ul className="space-y-2 text-neutral-400 text-xs">
              <li>Paris — Avenue Montaigne</li>
              <li>Milan — Via Montenapoleone</li>
              <li>New York — Soho Studio</li>
              <li>London — Mayfair Office</li>
            </ul>
          </div>

          {/* Column 3: Direct Contacts */}
          <div className="space-y-3 text-xs tracking-wider">
            <div className="font-semibold uppercase text-neutral-200 tracking-[0.25em] text-[11px] mb-4">
              Direct Inquiries
            </div>
            <p className="text-neutral-400 leading-relaxed text-xs">
              booking@silhouette-models.com
              <br />
              press@yogi-model.com
              <br />
              +33 (0)1 42 68 55 00
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            © {new Date().getFullYear()} {modelInfo.name} · All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="cursor-default hover:text-neutral-400 transition-colors">Digital Comp Card</span>
            <span className="cursor-default hover:text-neutral-400 transition-colors">Privacy & Likeness Rights</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


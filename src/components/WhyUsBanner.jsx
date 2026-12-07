import React from 'react';
import { WhatsAppAction } from './common/StorefrontAction';

export default function WhyUsBanner({ href, dark = false }) {
  return (
    <section id={dark ? undefined : 'why-us-light'} className="bg-white py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className={`grid overflow-hidden rounded-[20px] shadow-sm md:min-h-[260px] md:aspect-[1240/440] ${dark
          ? 'bg-gradient-to-r from-[#191919] to-[#143045] text-white md:grid-cols-[42.34%_57.66%]'
          : 'bg-gradient-to-r from-[#dcdddc] to-[#dbdbd9] text-[#0a5c3b] md:grid-cols-[57.66%_42.34%]'
        }`}>
          <div className={`relative aspect-[715/440] overflow-hidden md:aspect-auto ${dark ? 'md:order-2' : ''}`}>
            <img
              alt=""
              width="715"
              height="440"
              src={dark ? '/figma-assets/why-us-dark-photo.png' : '/figma-assets/why-us-light-photo.png'}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-col items-center justify-center gap-3 px-4 py-6 text-center md:gap-4 md:px-6 lg:gap-6">
            <h2 className="text-2xl font-semibold leading-tight tracking-tight lg:text-4xl">Why Us Over Others?</h2>
            <p className="text-sm font-semibold leading-relaxed lg:text-lg">
              Premium 1:1 High-Quality<br />Luxury Replica Watches
            </p>
            <WhatsAppAction href={href} appearance={dark ? 'bannerGreen' : 'bannerLight'} className="mt-1 md:mt-3">
              Contact us via WhatsApp
            </WhatsAppAction>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';

export default function StorefrontAction({ href, appearance = 'green', className = '', children, ...props }) {
  const Action = href ? 'a' : 'button';
  return (
    <Action
      {...(href ? { href } : { type: 'button' })}
      {...props}
      data-appearance={appearance}
      className={`storefront-action ${className}`}
    >
      {children}
    </Action>
  );
}

export function WhatsAppAction({ href, children, ...props }) {
  return (
    <StorefrontAction href={href} {...(href ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span className="min-w-0 text-balance">{children}</span>
    </StorefrontAction>
  );
}

export function ContactPriceButton(props) {
  return <WhatsAppAction {...props}>Giá: Liên hệ</WhatsAppAction>;
}

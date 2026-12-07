import React from 'react';
import { useStore } from '../context/StoreContext';
import WhyUsBanner from './WhyUsBanner';

export default function WhyUsLightBanner() {
  const { getWhatsAppContactUrl } = useStore();
  const whatsappUrl = getWhatsAppContactUrl
    ? getWhatsAppContactUrl('Xin chào Thanh Phuong Luxury Watch, tôi muốn tư vấn đồng hồ chế tác 1:1')
    : 'https://wa.me/84977889986';

  return <WhyUsBanner href={whatsappUrl} />;
}

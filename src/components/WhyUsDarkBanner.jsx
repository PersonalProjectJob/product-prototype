import React from 'react';
import { useStore } from '../context/StoreContext';
import WhyUsBanner from './WhyUsBanner';

export default function WhyUsDarkBanner() {
  const { getWhatsAppContactUrl } = useStore();
  const whatsappUrl = getWhatsAppContactUrl
    ? getWhatsAppContactUrl('Xin chào Thanh Phuong Luxury Watch, tôi muốn tìm hiểu các mẫu đồng hồ Super Clone 1:1')
    : 'https://wa.me/84977889986';

  return <WhyUsBanner href={whatsappUrl} dark />;
}

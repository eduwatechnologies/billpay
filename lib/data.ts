import type { IconName } from '@/components/Icon';

import type { ImageSourcePropType } from 'react-native';

export type Network = {
  id: string;
  name: string;
  /** Badge colours and short mark, used until you add the official logo. */
  bg: string;
  fg: string;
  mark: string;
  /** Official logo file, e.g. require('@/assets/networks/mtn.png'). When set, it replaces the badge. */
  logo?: ImageSourcePropType;
};

export const NETWORKS: Network[] = [
  { id: 'MTN', name: 'MTN', bg: '#FFCC00', fg: '#000000', mark: 'MTN' },
  { id: 'Airtel', name: 'Airtel', bg: '#E40000', fg: '#FFFFFF', mark: 'airtel' },
  { id: 'Glo', name: 'Glo', bg: '#50B651', fg: '#000000', mark: 'glo' },
  { id: '9mobile', name: '9mobile', bg: '#006E3A', fg: '#FFFFFF', mark: '9m' },
];

type Service = { icon: IconName; label: string; href?: string };
export const SERVICES: Service[] = [
  { icon: 'smartphone', label: 'Airtime', href: '/buy/airtime' },
  { icon: 'wifi', label: 'Data', href: '/buy/data' },
  { icon: 'tv', label: 'Cable TV', href: '/buy/cable' },
  { icon: 'zap', label: 'Electricity', href: '/buy/electricity' },
  { icon: 'book-open', label: 'Education', href: '/buy/education' },
  { icon: 'gift', label: 'Gift card', href: '/buy/gift-card' },
  { icon: 'repeat', label: 'A2C', href: '/buy/a2c' },
  { icon: 'more-horizontal', label: 'More', href: '/services' },
];

export const SERVICE_GROUPS: { title: string; items: Service[] }[] = [
  { title: 'Airtime and data', items: [SERVICES[0], SERVICES[1], { icon: 'message-square', label: 'Bulk SMS', href: '/buy/bulk-sms' }] },
  { title: 'Bills', items: [SERVICES[2], SERVICES[3], { icon: 'award', label: 'Betting', href: '/buy/betting' }] },
  { title: 'More', items: [SERVICES[4], SERVICES[5], SERVICES[6]] },
];

// SAMPLE PRICES for the prototype. Replace with your own pricing from the backend.
export const DATA_PLANS = [
  { id: '1gb', size: '1 GB', validity: '7 days', price: 300 },
  { id: '2gb', size: '2 GB', validity: '30 days', price: 600 },
  { id: '5gb', size: '5 GB', validity: '30 days', price: 1500 },
  { id: '10gb', size: '10 GB', validity: '30 days', price: 2900 },
];

export const ADS = [
  { id: '1', title: '[AD HEADLINE 1]', body: '[One line about the offer]', bg: '#E6ECFD' },
  { id: '2', title: '[AD HEADLINE 2]', body: '[One line about the offer]', bg: '#FFF1D6' },
  { id: '3', title: '[AD HEADLINE 3]', body: '[One line about the offer]', bg: '#E3F5EA' },
];

/**
 * The "what's new" popup shown on Home. Bump `id` when you publish a new
 * update so it appears again for everyone.
 */
export type AppUpdate = {
  id: string;
  version: string;
  title: string;
  body: string;
  highlights: string[];
  cta: string;
};

export const APP_UPDATE: AppUpdate = {
  id: '2026-12-05',
  version: 'v1.1.0',
  title: 'Faster payments and a safer wallet',
  body: 'We have been busy making BillPay quicker and clearer. Here is what is new.',
  highlights: [
    'Review every purchase before you confirm it.',
    'Set a 4-digit transaction PIN for safer payments.',
    'Log in with your fingerprint or face.',
  ],
  cta: 'Got it',
};

export type TxStatus = 'success' | 'pending' | 'failed';
export const TRANSACTIONS: { id: string; icon: IconName; title: string; sub: string; amount: string; status: TxStatus; kind: string }[] = [
  { id: 't1', icon: 'smartphone', title: 'MTN airtime', sub: '08012345678 · [DATE]', amount: '-₦500.00', status: 'success', kind: 'Airtime' },
  { id: 't2', icon: 'wifi', title: 'Data 2 GB', sub: '08012345678 · [DATE]', amount: '-₦600.00', status: 'success', kind: 'Data' },
  { id: 't3', icon: 'plus', title: 'Wallet funding', sub: 'Bank transfer · [DATE]', amount: '+₦5,000.00', status: 'success', kind: 'Funding' },
  { id: 't4', icon: 'zap', title: 'Electricity', sub: 'Prepaid meter · [DATE]', amount: '-₦2,000.00', status: 'pending', kind: 'Bills' },
  { id: 't5', icon: 'tv', title: 'Cable TV', sub: '[PROVIDER] · [DATE]', amount: '-₦600.00', status: 'failed', kind: 'Bills' },
];

export const naira = (n: number) =>
  '₦' + n.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const NOTIFICATIONS: { id: string; icon: IconName; tone: 'success' | 'warn' | 'brand'; title: string; body: string; time: string; group: 'Today' | 'Earlier'; unread: boolean }[] = [
  { id: 'n1', icon: 'plus', tone: 'success', title: 'Wallet funded', body: '₦5,000.00 was added to your wallet.', time: '[TIME]', group: 'Today', unread: true },
  { id: 'n2', icon: 'smartphone', tone: 'success', title: 'Airtime purchase successful', body: 'MTN airtime ₦500.00 to 08012345678.', time: '[TIME]', group: 'Today', unread: true },
  { id: 'n3', icon: 'zap', tone: 'warn', title: 'Electricity payment pending', body: 'We are confirming your ₦2,000.00 payment.', time: '[TIME]', group: 'Today', unread: false },
  { id: 'n4', icon: 'users', tone: 'brand', title: 'A friend joined', body: '[FRIEND] signed up with your referral code.', time: '[DATE]', group: 'Earlier', unread: false },
  { id: 'n5', icon: 'tag', tone: 'brand', title: '[PROMO TITLE]', body: '[One line about the offer]', time: '[DATE]', group: 'Earlier', unread: false },
];

export const GIFT_CATEGORIES: { icon: IconName; label: string }[] = [
  { icon: 'shopping-bag', label: 'Shopping' },
  { icon: 'film', label: 'Streaming' },
  { icon: 'play-circle', label: 'Gaming' },
  { icon: 'music', label: 'Music' },
  { icon: 'coffee', label: 'Food' },
  { icon: 'gift', label: 'Other' },
];

// SAMPLE rate per SMS page for the prototype. Replace with your provider pricing.
export const SMS_RATE = 5;

import React, { useState } from 'react';
import NumericStepper from './NumericStepper';

/* ─── SVG Icon Components ─── */
const SwapIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="8" fill="#F3F0DF" />
        <path fillRule="evenodd" clipRule="evenodd" d="M15.3119 7.70836C15.5682 7.98023 15.5618 8.41435 15.2974 8.67799L12.8118 11.1571H21.8333C22.2015 11.1571 22.5 11.4641 22.5 11.8429C22.5 12.2216 22.2015 12.5286 21.8333 12.5286H12.8118L15.2974 15.0077C15.5618 15.2714 15.5682 15.7055 15.3119 15.9774C15.0556 16.2492 14.6336 16.2559 14.3692 15.9923L10.7026 12.3351C10.5731 12.206 10.5 12.0284 10.5 11.8429C10.5 11.6573 10.5731 11.4797 10.7026 11.3506L14.3692 7.69344C14.6336 7.4298 15.0556 7.43648 15.3119 7.70836ZM17.6881 15.0226C17.9444 14.7508 18.3664 14.7441 18.6308 15.0077L22.2974 18.6649C22.4269 18.794 22.5 18.9716 22.5 19.1571C22.5 19.3427 22.4269 19.5203 22.2974 19.6494L18.6308 23.3066C18.3664 23.5702 17.9444 23.5635 17.6881 23.2916C17.4318 23.0198 17.4382 22.5856 17.7026 22.322L20.1882 19.8429L11.1667 19.8429C10.7985 19.8429 10.5 19.5359 10.5 19.1571C10.5 18.7784 10.7985 18.4714 11.1667 18.4714L20.1882 18.4714L17.7026 15.9923C17.4382 15.7286 17.4318 15.2945 17.6881 15.0226Z" fill="#9B924B" />
    </svg>
);

const InfoIconGold = () => (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8.49935" cy="8.49984" r="7.08333" stroke="#C2B65E" strokeWidth="1.53538" />
        <path d="M8.5 12.0415V7.7915" stroke="#C2B65E" strokeWidth="1.53538" strokeLinecap="round" />
        <circle cx="0.708333" cy="0.708333" r="0.708333" transform="matrix(1 0 0 -1 7.79102 6.375)" fill="#C2B65E" />
    </svg>
);

const InfoIconBlue = () => (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8.49935" cy="8.49984" r="7.08333" stroke="#167ABC" strokeWidth="1.53538" />
        <path d="M8.5 12.0415V7.7915" stroke="#167ABC" strokeWidth="1.53538" strokeLinecap="round" />
        <circle cx="0.708333" cy="0.708333" r="0.708333" transform="matrix(1 0 0 -1 7.79102 6.375)" fill="#167ABC" />
    </svg>
);

const ChevronDownGold = () => (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.0902 8.57715L12.8418 14.8255C12.1039 15.5634 10.8964 15.5634 10.1585 14.8255L3.91016 8.57715" stroke="#C2B65E" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ChevronDownBlue = () => (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.0902 8.57715L12.8418 14.8255C12.1039 15.5634 10.8964 15.5634 10.1585 14.8255L3.91016 8.57715" stroke="#4494C9" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const MinusIconGold = () => (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.3743 12.2186C14.7713 12.2186 15.0931 11.8968 15.0931 11.4998C15.0931 11.1029 14.7713 10.7811 14.3743 10.7811H8.62435C8.22739 10.7811 7.9056 11.1029 7.9056 11.4998C7.9056 11.8968 8.22739 12.2186 8.62435 12.2186H14.3743Z" fill="#C2B65E" stroke="#C2B65E" strokeWidth="0.29" strokeLinecap="round" />
        <path fillRule="evenodd" clipRule="evenodd" d="M11.5543 1.19775H11.4444C9.23216 1.19774 7.49849 1.19773 6.14582 1.37959C4.76128 1.56574 3.66876 1.95419 2.81123 2.81172C1.9537 3.66924 1.56525 4.76177 1.37911 6.14631C1.19724 7.49898 1.19725 9.23263 1.19727 11.4448V11.5548C1.19725 13.767 1.19724 15.5007 1.37911 16.8534C1.56525 18.2379 1.9537 19.3304 2.81123 20.188C3.66876 21.0455 4.76128 21.4339 6.14582 21.6201C7.49849 21.8019 9.23215 21.8019 11.4444 21.8019H11.5543C13.7665 21.8019 15.5002 21.8019 16.8529 21.6201C18.2374 21.4339 19.3299 21.0455 20.1875 20.188C21.045 19.3304 21.4334 18.2379 21.6196 16.8534C21.8015 15.5007 21.8014 13.767 21.8014 11.5548V11.4449C21.8014 9.23264 21.8015 7.49898 21.6196 6.14631C21.4334 4.76177 21.045 3.66924 20.1875 2.81172C19.3299 1.95419 18.2374 1.56574 16.8529 1.37959C15.5002 1.19773 13.7665 1.19774 11.5543 1.19775ZM3.8277 3.82818C4.37362 3.28226 5.11222 2.96899 6.33736 2.80428C7.58317 2.63678 9.22022 2.63525 11.4993 2.63525C13.7785 2.63525 15.4155 2.63678 16.6613 2.80428C17.8865 2.96899 18.6251 3.28226 19.171 3.82818C19.7169 4.3741 20.0302 5.11271 20.1949 6.33785C20.3624 7.58366 20.3639 9.2207 20.3639 11.4998C20.3639 13.779 20.3624 15.416 20.1949 16.6618C20.0302 17.887 19.7169 18.6256 19.171 19.1715C18.6251 19.7174 17.8865 20.0307 16.6613 20.1954C15.4155 20.3629 13.7785 20.3644 11.4993 20.3644C9.22022 20.3644 7.58317 20.3629 6.33736 20.1954C5.11222 20.0307 4.37362 19.7174 3.8277 19.1715C3.28178 18.6256 2.9685 17.887 2.80379 16.6618C2.63629 15.416 2.63477 13.779 2.63477 11.4998C2.63477 9.2207 2.63629 7.58366 2.80379 6.33785C2.9685 5.11271 3.28178 4.3741 3.8277 3.82818Z" fill="#C2B65E" stroke="#C2B65E" strokeWidth="0.29" strokeLinecap="round" />
    </svg>
);

const PlusIconGold = () => (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.2181 8.62484C12.2181 8.22788 11.8963 7.90609 11.4993 7.90609C11.1024 7.90609 10.7806 8.22788 10.7806 8.62484L10.7806 10.7811H8.62435C8.22739 10.7811 7.9056 11.1029 7.9056 11.4999C7.9056 11.8968 8.22739 12.2186 8.62435 12.2186H10.7806V14.3748C10.7806 14.7718 11.1024 15.0936 11.4993 15.0936C11.8963 15.0936 12.2181 14.7718 12.2181 14.3748L12.2181 12.2186H14.3743C14.7713 12.2186 15.0931 11.8968 15.0931 11.4999C15.0931 11.1029 14.7713 10.7811 14.3743 10.7811H12.2181V8.62484Z" fill="#C2B65E" stroke="#C2B65E" strokeWidth="0.29" strokeLinecap="round" />
        <path fillRule="evenodd" clipRule="evenodd" d="M11.5543 1.19775H11.4444C9.23216 1.19774 7.49849 1.19773 6.14582 1.37959C4.76128 1.56574 3.66876 1.95419 2.81123 2.81172C1.9537 3.66924 1.56525 4.76177 1.37911 6.14631C1.19724 7.49898 1.19725 9.23263 1.19727 11.4448V11.5548C1.19725 13.767 1.19724 15.5007 1.37911 16.8534C1.56525 18.2379 1.9537 19.3304 2.81123 20.188C3.66876 21.0455 4.76128 21.4339 6.14582 21.6201C7.49849 21.8019 9.23215 21.8019 11.4444 21.8019H11.5543C13.7665 21.8019 15.5002 21.8019 16.8529 21.6201C18.2374 21.4339 19.3299 21.0455 20.1875 20.188C21.045 19.3304 21.4334 18.2379 21.6196 16.8534C21.8015 15.5007 21.8014 13.767 21.8014 11.5548V11.4449C21.8014 9.23264 21.8015 7.49898 21.6196 6.14631C21.4334 4.76177 21.045 3.66924 20.1875 2.81172C19.3299 1.95419 18.2374 1.56574 16.8529 1.37959C15.5002 1.19773 13.7665 1.19774 11.5543 1.19775ZM3.8277 3.82818C4.37362 3.28226 5.11222 2.96899 6.33736 2.80428C7.58317 2.63678 9.22022 2.63525 11.4993 2.63525C13.7785 2.63525 15.4155 2.63678 16.6613 2.80428C17.8865 2.96899 18.6251 3.28226 19.171 3.82818C19.7169 4.3741 20.0302 5.11271 20.1949 6.33785C20.3624 7.58366 20.3639 9.2207 20.3639 11.4998C20.3639 13.779 20.3624 15.416 20.1949 16.6618C20.0302 17.887 19.7169 18.6256 19.171 19.1715C18.6251 19.7174 17.8865 20.0307 16.6613 20.1954C15.4155 20.3629 13.7785 20.3644 11.4993 20.3644C9.22022 20.3644 7.58317 20.3629 6.33736 20.1954C5.11222 20.0307 4.37362 19.7174 3.8277 19.1715C3.28178 18.6256 2.9685 17.887 2.80379 16.6618C2.63629 15.416 2.63477 13.779 2.63477 11.4998C2.63477 9.2207 2.63629 7.58366 2.80379 6.33785C2.9685 5.11271 3.28178 4.3741 3.8277 3.82818Z" fill="#C2B65E" stroke="#C2B65E" strokeWidth="0.29" strokeLinecap="round" />
    </svg>
);

const MinusIconBlue = () => (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.3743 12.2186C14.7713 12.2186 15.0931 11.8968 15.0931 11.4998C15.0931 11.1029 14.7713 10.7811 14.3743 10.7811H8.62435C8.22739 10.7811 7.9056 11.1029 7.9056 11.4998C7.9056 11.8968 8.22739 12.2186 8.62435 12.2186H14.3743Z" fill="#4494C9" stroke="#4494C9" strokeWidth="0.29" strokeLinecap="round" />
        <path fillRule="evenodd" clipRule="evenodd" d="M11.5543 1.19775H11.4444C9.23216 1.19774 7.49849 1.19773 6.14582 1.37959C4.76128 1.56574 3.66876 1.95419 2.81123 2.81172C1.9537 3.66924 1.56525 4.76177 1.37911 6.14631C1.19724 7.49898 1.19725 9.23263 1.19727 11.4448V11.5548C1.19725 13.767 1.19724 15.5007 1.37911 16.8534C1.56525 18.2379 1.9537 19.3304 2.81123 20.188C3.66876 21.0455 4.76128 21.4339 6.14582 21.6201C7.49849 21.8019 9.23215 21.8019 11.4444 21.8019H11.5543C13.7665 21.8019 15.5002 21.8019 16.8529 21.6201C18.2374 21.4339 19.3299 21.0455 20.1875 20.188C21.045 19.3304 21.4334 18.2379 21.6196 16.8534C21.8015 15.5007 21.8014 13.767 21.8014 11.5548V11.4449C21.8014 9.23264 21.8015 7.49898 21.6196 6.14631C21.4334 4.76177 21.045 3.66924 20.1875 2.81172C19.3299 1.95419 18.2374 1.56574 16.8529 1.37959C15.5002 1.19773 13.7665 1.19774 11.5543 1.19775ZM3.8277 3.82818C4.37362 3.28226 5.11222 2.96899 6.33736 2.80428C7.58317 2.63678 9.22022 2.63525 11.4993 2.63525C13.7785 2.63525 15.4155 2.63678 16.6613 2.80428C17.8865 2.96899 18.6251 3.28226 19.171 3.82818C19.7169 4.3741 20.0302 5.11271 20.1949 6.33785C20.3624 7.58366 20.3639 9.2207 20.3639 11.4998C20.3639 13.779 20.3624 15.416 20.1949 16.6618C20.0302 17.887 19.7169 18.6256 19.171 19.1715C18.6251 19.7174 17.8865 20.0307 16.6613 20.1954C15.4155 20.3629 13.7785 20.3644 11.4993 20.3644C9.22022 20.3644 7.58317 20.3629 6.33736 20.1954C5.11222 20.0307 4.37362 19.7174 3.8277 19.1715C3.28178 18.6256 2.9685 17.887 2.80379 16.6618C2.63629 15.416 2.63477 13.779 2.63477 11.4998C2.63477 9.2207 2.63629 7.58366 2.80379 6.33785C2.9685 5.11271 3.28178 4.3741 3.8277 3.82818Z" fill="#4494C9" stroke="#4494C9" strokeWidth="0.29" strokeLinecap="round" />
    </svg>
);

const PlusIconBlue = () => (
    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.2181 8.62484C12.2181 8.22788 11.8963 7.90609 11.4993 7.90609C11.1024 7.90609 10.7806 8.22788 10.7806 8.62484L10.7806 10.7811H8.62435C8.22739 10.7811 7.9056 11.1029 7.9056 11.4999C7.9056 11.8968 8.22739 12.2186 8.62435 12.2186H10.7806V14.3748C10.7806 14.7718 11.1024 15.0936 11.4993 15.0936C11.8963 15.0936 12.2181 14.7718 12.2181 14.3748L12.2181 12.2186H14.3743C14.7713 12.2186 15.0931 11.8968 15.0931 11.4999C15.0931 11.1029 14.7713 10.7811 14.3743 10.7811H12.2181V8.62484Z" fill="#4494C9" stroke="#4494C9" strokeWidth="0.29" strokeLinecap="round" />
        <path fillRule="evenodd" clipRule="evenodd" d="M11.5543 1.19775H11.4444C9.23216 1.19774 7.49849 1.19773 6.14582 1.37959C4.76128 1.56574 3.66876 1.95419 2.81123 2.81172C1.9537 3.66924 1.56525 4.76177 1.37911 6.14631C1.19724 7.49898 1.19725 9.23263 1.19727 11.4448V11.5548C1.19725 13.767 1.19724 15.5007 1.37911 16.8534C1.56525 18.2379 1.9537 19.3304 2.81123 20.188C3.66876 21.0455 4.76128 21.4339 6.14582 21.6201C7.49849 21.8019 9.23215 21.8019 11.4444 21.8019H11.5543C13.7665 21.8019 15.5002 21.8019 16.8529 21.6201C18.2374 21.4339 19.3299 21.0455 20.1875 20.188C21.045 19.3304 21.4334 18.2379 21.6196 16.8534C21.8015 15.5007 21.8014 13.767 21.8014 11.5548V11.4449C21.8014 9.23264 21.8015 7.49898 21.6196 6.14631C21.4334 4.76177 21.045 3.66924 20.1875 2.81172C19.3299 1.95419 18.2374 1.56574 16.8529 1.37959C15.5002 1.19773 13.7665 1.19774 11.5543 1.19775ZM3.8277 3.82818C4.37362 3.28226 5.11222 2.96899 6.33736 2.80428C7.58317 2.63678 9.22022 2.63525 11.4993 2.63525C13.7785 2.63525 15.4155 2.63678 16.6613 2.80428C17.8865 2.96899 18.6251 3.28226 19.171 3.82818C19.7169 4.3741 20.0302 5.11271 20.1949 6.33785C20.3624 7.58366 20.3639 9.2207 20.3639 11.4998C20.3639 13.779 20.3624 15.416 20.1949 16.6618C20.0302 17.887 19.7169 18.6256 19.171 19.1715C18.6251 19.7174 17.8865 20.0307 16.6613 20.1954C15.4155 20.3629 13.7785 20.3644 11.4993 20.3644C9.22022 20.3644 7.58317 20.3629 6.33736 20.1954C5.11222 20.0307 4.37362 19.7174 3.8277 19.1715C3.28178 18.6256 2.9685 17.887 2.80379 16.6618C2.63629 15.416 2.63477 13.779 2.63477 11.4998C2.63477 9.2207 2.63629 7.58366 2.80379 6.33785C2.9685 5.11271 3.28178 4.3741 3.8277 3.82818Z" fill="#4494C9" stroke="#4494C9" strokeWidth="0.29" strokeLinecap="round" />
    </svg>
);

const AccordionChevronLeft = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.9998 19.9201L8.47984 13.4001C7.70984 12.6301 7.70984 11.3701 8.47984 10.6001L14.9998 4.08008" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const AccordionChevronDown = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ChevronUpIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.9201 15.0501L13.4001 8.53014C12.6301 7.76014 11.3701 7.76014 10.6001 8.53014L4.08008 15.0501" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ChevronDownCardIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.9201 9.00016L13.4001 15.5202C12.6301 16.2902 11.3701 16.2902 10.6001 15.5202L4.08008 9.00016" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CheckboxChecked = () => (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
        <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const CheckboxUnchecked = () => (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="9" y="9" width="18" height="18" rx="6.2" stroke="#D4D4D8" strokeWidth="2" />
    </svg>
);

const SmallChevronRight = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-90">
        <path d="M3.33268 10.3991L7.99935 5.73242L12.666 10.3991" stroke="#A1A1AA" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const SmallChevronCollapsed = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="-rotate-90">
        <path d="M12.6673 5.73275L8.00065 10.3994L3.33398 5.73275" stroke="#A1A1AA" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CertificationBadge = () => (
    <div className="relative w-[55px] h-[58px] flex-shrink-0 overflow-visible">
        <svg width="23" height="38" viewBox="0 0 23 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-0 bottom-0">
            <path d="M6.96513 37.2764L13.3373 29.0639L22.3711 33.7528L15.407 0L-4.00543e-05 3.52251L6.96513 37.2764Z" fill="#126296" />
        </svg>
        <svg width="26" height="39" viewBox="0 0 26 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute right-0 bottom-0">
            <path d="M-0.00069809 32.5952L9.51335 29.1104L14.8776 38.0858L25.7324 5.49057L10.8542 0L-0.00069809 32.5952Z" fill="#126296" />
        </svg>
        <svg width="51" height="54" viewBox="0 0 51 54" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-0 top-0">
            <path d="M3.43323e-05 26.5373C3.43323e-05 27.7814 2.07284 28.8569 2.23504 30.0532C2.40146 31.2795 0.7015 32.9238 1.0259 34.088C1.35557 35.2732 3.63271 35.689 4.11404 36.7967C4.60065 37.9165 3.41257 39.9999 4.04032 41.0266C4.67227 42.0588 6.96731 41.7827 7.72882 42.7074C8.49137 43.6333 7.90682 45.986 8.78629 46.7888C9.6647 47.5904 11.7933 46.648 12.7739 47.3132C13.7492 47.974 13.8145 50.4055 14.8783 50.9178C15.9305 51.4245 17.7189 49.8889 18.8449 50.2359C19.9508 50.5774 20.6681 52.8892 21.833 53.0643C22.9705 53.2351 24.2733 51.2294 25.4551 51.2294C26.6368 51.2294 27.9397 53.2351 29.0772 53.0643C30.2421 52.8892 30.9594 50.5774 32.0653 50.2359C33.1912 49.8889 34.9797 51.4245 36.0319 50.9178C37.0957 50.4055 37.161 47.974 38.1363 47.3132C39.1169 46.648 41.2465 47.5904 42.1239 46.7888C43.0034 45.986 42.4188 43.6333 43.1814 42.7074C43.9429 41.7827 46.2379 42.0599 46.8699 41.0266C47.4976 39.9999 46.3095 37.9165 46.7961 36.7967C47.2775 35.689 49.5536 35.2732 49.8843 34.088C50.2087 32.9238 48.5087 31.2806 48.6751 30.0532C48.8374 28.8557 50.9102 27.7814 50.9102 26.5373C50.9102 25.2933 48.8374 24.2178 48.6751 23.0215C48.5087 21.7952 50.2087 20.1509 49.8843 18.9867C49.5546 17.8014 47.2775 17.3857 46.7961 16.278C46.3095 15.1582 47.4976 13.0748 46.8699 12.0481C46.2379 11.0158 43.9429 11.2919 43.1814 10.3672C42.4188 9.44141 43.0034 7.08862 42.1239 6.28588C41.2455 5.48425 39.1169 6.42669 38.1363 5.76144C37.161 5.10062 37.0957 2.66912 36.0319 2.15687C34.9797 1.65017 33.1912 3.1858 32.0653 2.83876C30.9594 2.49726 30.2421 0.185498 29.0772 0.0103144C27.9397 -0.160434 26.6368 1.84531 25.4551 1.84531C24.2733 1.84531 22.9705 -0.160434 21.833 0.0103144C20.6681 0.185498 19.9508 2.49726 18.8449 2.83876C17.7189 3.1858 15.9305 1.65017 14.8783 2.15687C13.8145 2.66912 13.7492 5.10062 12.7739 5.76144C11.7933 6.42669 9.66365 5.48425 8.78629 6.28588C7.90682 7.08862 8.49137 9.44141 7.72882 10.3672C6.96731 11.2919 4.67227 11.0147 4.04032 12.0481C3.41257 13.0748 4.60065 15.1582 4.11404 16.278C3.63271 17.3857 1.35662 17.8014 1.0259 18.9867C0.7015 20.1509 2.40146 21.7941 2.23504 23.0215C2.07284 24.2189 3.43323e-05 25.2933 3.43323e-05 26.5373Z" fill="#126296" />
        </svg>
        <svg width="39" height="42" viewBox="0 0 39 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-[6px] top-[6px]">
            <path d="M19.4964 41.0462C8.72924 41.0462 0.00069809 31.8577 0.00069809 20.5231C0.00069809 9.1885 8.72924 0 19.4964 0C30.2636 0 38.9922 9.1885 38.9922 20.5231C38.9922 31.8577 30.2636 41.0462 19.4964 41.0462Z" fill="white" />
        </svg>
        <svg width="35" height="37" viewBox="0 0 35 37" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-[8px] top-[9px]">
            <path d="M17.3364 36.4981C7.76221 36.4981 0.000835419 28.3277 0.000835419 18.249C0.000835419 8.17037 7.76221 0 17.3364 0C26.9105 0 34.6719 8.17037 34.6719 18.249C34.6719 28.3277 26.9105 36.4981 17.3364 36.4981Z" fill="#126296" />
        </svg>
    </div>
);

/* ─── Shared Row for Current → New fields ─── */
const PromotionRow = ({ currentLabel, currentValue, newLabel, newPlaceholder, value, onChange, isDropdown = true }) => (
    <div className="self-stretch inline-flex justify-start items-center gap-3.5">
        <div className="flex-1 inline-flex flex-col justify-start items-start">
            <div className="self-stretch pb-2.5 inline-flex justify-start items-center gap-1">
                <div className="text-zinc-600 text-base font-semibold font-['Inter'] leading-6">{currentLabel}</div>
            </div>
            <div className="self-stretch px-2.5 py-1.5 bg-[#F3F0DF] rounded-2xl inline-flex justify-start items-center">
                <div className="self-stretch px-2.5 pb-[3.07px] inline-flex flex-col justify-center items-start">
                    <div className="inline-flex justify-start items-center gap-4">
                        <div className="text-zinc-900 text-base font-normal font-['Inter'] leading-8">{currentValue}</div>
                    </div>
                </div>
            </div>
        </div>
        <div className="w-8 self-stretch relative">
            <div className="left-0 top-[42.11px] absolute"><SwapIcon /></div>
        </div>
        <div className="flex-1 inline-flex flex-col justify-start items-start">
            <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch pb-2.5 inline-flex justify-start items-center gap-1">
                    <div className="text-zinc-600 text-base font-semibold font-['Inter'] leading-6">{newLabel}</div>
                    <InfoIconGold />
                </div>
                <div className="self-stretch px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 inline-flex justify-between items-center">
                    <div className="self-stretch px-2.5 pb-[3.07px] inline-flex flex-col justify-center items-start">
                        <div className="inline-flex justify-start items-center gap-4">
                            {isDropdown ? (
                                <div className="text-zinc-300 text-base font-normal font-['Inter'] leading-8">{newPlaceholder}</div>
                            ) : (
                                <NumericStepper value={value} onChange={onChange} placeholder={newPlaceholder} variant="gold" />
                            )}
                        </div>
                    </div>
                    {isDropdown && (
                        <div className="flex justify-start items-center gap-[5px]"><ChevronDownGold /></div>
                    )}
                </div>
            </div>
        </div>
    </div>
);

/* ─── Training Detail Table ─── */
const TrainingDetailTable = () => (
    <div className="self-stretch flex flex-col justify-start items-start">
        <div className="self-stretch p-4 bg-[#126296] rounded-tl-xl rounded-tr-xl inline-flex justify-between items-center">
            <div className="text-zinc-50 text-base font-bold font-['Inter'] leading-7">LOREM</div>
        </div>
        {[
            { label: 'Investissement du Trimestre:', value: '1,000' },
            { label: 'Investissement total', value: '10000' },
            { label: 'Niveau', value: '2' },
            { label: 'Progression niveau suivant', value: '20%' },
            { label: 'Coût du passage niveau suivant', value: '20000' },
        ].map((row, i, arr) => (
            <div key={i} className={`self-stretch p-4 ${i === 0 ? 'bg-[#EBF5FF]' : 'bg-[#EBF5FF]'} ${i === arr.length - 1 ? 'rounded-bl-xl rounded-br-xl' : ''} border-t border-zinc-50 inline-flex justify-between items-center`}>
                <div className="flex-1 text-zinc-700 text-base font-semibold font-['Inter'] leading-6">{row.label}</div>
                <div className="text-[#0e6aaf] text-lg font-semibold font-['Inter'] leading-7">{row.value}</div>
            </div>
        ))}
    </div>
);

/* ─── Training Item (with expand) ─── */
const TrainingItem = ({ name, checked, expanded, onToggle, value, onChange, hasCertification = true }) => (
    <div className="self-stretch rounded-2xl flex flex-col justify-start items-start overflow-hidden">
        <div className="self-stretch p-2.5 rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-100 flex flex-col justify-start items-start gap-2.5 overflow-hidden">
            <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                <button onClick={onToggle} className="self-stretch inline-flex justify-start items-center gap-3 cursor-pointer">
                    {checked ? <CheckboxChecked /> : <CheckboxUnchecked />}
                    <div className="flex-1 inline-flex flex-col justify-start items-start">
                        <div className="self-stretch text-left text-zinc-700 text-base font-bold font-['Inter'] leading-6">{name}</div>
                    </div>
                    {expanded ? <SmallChevronRight /> : <SmallChevronCollapsed />}
                </button>
                {expanded && (
                    <>
                        <TrainingDetailTable />
                        {/* Certification */}
                        {hasCertification && (
                            <div className="self-stretch p-5 bg-zinc-50 rounded-xl flex justify-between items-center">
                                <div className="flex flex-col gap-1">
                                    <div className="text-zinc-900 text-base font-semibold font-['Inter'] leading-7">Certification</div>
                                    <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-7">Nom du certification</div>
                                </div>
                                <CertificationBadge />
                            </div>
                        )}
                        {/* Investment */}
                        <div className="self-stretch p-5 bg-[#EBF5FF] rounded-xl inline-flex justify-start items-start gap-2.5">
                            <div className="flex-1 inline-flex flex-col justify-start items-start">
                                <div className="self-stretch pr-3 pb-3 inline-flex justify-start items-center gap-1">
                                    <div className="text-zinc-600 text-base font-semibold font-['Inter'] leading-7">Votre Investissement</div>
                                    <InfoIconBlue />
                                </div>
                                <div className="self-stretch h-12 min-h-12 bg-white rounded-xl outline outline-[1px] outline-zinc-200 overflow-hidden">
                                     <NumericStepper value={value} onChange={onChange} placeholder="Prix" variant="blue" />
                                </div>
                                <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-8 mt-1">Valeur précédente : 1000 BA</div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    </div>
);

/* ─── Formation Accordion ─── */
const FormationAccordion = ({ title, isExpanded, onToggle, children }) => (
    <div className="self-stretch px-4 pb-4 bg-white rounded-xl shadow-[0px_0px_4px_-2px_rgba(0,0,0,0.10),0px_0px_6px_-1px_rgba(0,0,0,0.10)] flex flex-col justify-start items-start gap-2 overflow-hidden">
        <button onClick={onToggle} className="self-stretch py-4 inline-flex justify-between items-center cursor-pointer">
            <div className="flex-1 inline-flex flex-col justify-center items-start">
                <div className="self-stretch text-left text-zinc-600 text-base font-semibold font-['Inter'] leading-6">{title}</div>
            </div>
            <div className="pl-3 flex justify-center items-center gap-2.5">
                {isExpanded ? <AccordionChevronDown /> : <AccordionChevronLeft />}
            </div>
        </button>
        {isExpanded && children}
    </div>
);

/* ─── Collapsed Formation Accordion ─── */
const CollapsedFormationAccordion = ({ title }) => (
    <div className="self-stretch px-4 bg-white rounded-xl shadow-[0px_0px_4px_-2px_rgba(0,0,0,0.10),0px_0px_6px_-1px_rgba(0,0,0,0.10)] flex flex-col justify-center items-start">
        <div className="self-stretch py-4 inline-flex justify-between items-center">
            <div className="flex-1 inline-flex flex-col justify-center items-start">
                <div className="self-stretch text-zinc-600 text-base font-semibold font-['Inter'] leading-6">{title}</div>
            </div>
            <div className="pl-3 flex justify-center items-center gap-2.5"><AccordionChevronLeft /></div>
        </div>
    </div>
);

/* ─── Member Card ─── */
const MemberCard = ({
    name,
    avatar,
    isExpanded,
    onToggle,
    currentDept,
    currentRole,
    currentSalary,
    salaryValue,
    onSalaryChange,
    trainingInvestments,
    onTrainingInvestmentChange
}) => {
    const [expandedFormation, setExpandedFormation] = useState('techniques');
    const [expandedTraining, setExpandedTraining] = useState(0);

    const handleTrainingChange = (trainingId, newValue) => {
        onTrainingInvestmentChange(trainingId, newValue);
    };

    return (
        <div className="self-stretch pb-3 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline outline-2 outline-offset-[-2px] outline-zinc-300 flex flex-col justify-start items-center">
            {/* Header */}
            <button onClick={onToggle} className="self-stretch pl-3.5 pr-3 pt-3 inline-flex justify-start items-center gap-3 cursor-pointer hover:bg-zinc-50 transition-colors rounded-t-xl">
                <div className="size-10 bg-zinc-100 rounded-2xl flex justify-center items-center gap-2.5">
                    <div className="size-11 rounded-2xl outline outline-4 outline-zinc-100 flex justify-start items-center gap-2.5">
                        <img src={avatar} alt={name} className="w-11 h-11 rounded-[13px] object-cover border-2 border-white" />
                    </div>
                </div>
                <div className="flex-1 inline-flex flex-col justify-start items-start">
                    <div className="self-stretch text-left text-[#0f4f7a] text-sm font-bold font-['Inter'] leading-5">{name}</div>
                </div>
                {isExpanded ? <ChevronUpIcon /> : <ChevronDownCardIcon />}
            </button>

            {isExpanded && (
                <>
                    {/* Promotion Fields */}
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-1.5">
                        <PromotionRow currentLabel="Département Actuel" currentValue={currentDept} newLabel="Nouveau Département" newPlaceholder="Département" />
                        <PromotionRow currentLabel="Poste Actuel" currentValue={currentRole} newLabel="Nouveau Poste" newPlaceholder="Poste" />
                        <PromotionRow
                            currentLabel="Salaire Actuel"
                            currentValue={currentSalary}
                            newLabel="Nouveau Salaire"
                            newPlaceholder="Salaire"
                            isDropdown={false}
                            value={salaryValue}
                            onChange={onSalaryChange}
                        />
                    </div>

                    {/* Formations */}
                    <div className="self-stretch px-3 flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch pb-2.5 inline-flex justify-start items-center gap-1">
                            <div className="text-zinc-600 text-base font-semibold font-['Inter'] leading-6">Listes des formations</div>
                        </div>
                        <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                            <div className="self-stretch px-0.5 pt-0.5 rounded-xl flex flex-col justify-start items-start gap-2">
                                {/* Formations techniques - expandable */}
                                <FormationAccordion
                                    title="Formations techniques"
                                    isExpanded={expandedFormation === 'techniques'}
                                    onToggle={() => setExpandedFormation(expandedFormation === 'techniques' ? null : 'techniques')}
                                >
                                    {/* Department Dropdown */}
                                    <div className="self-stretch h-12 min-h-12 px-2.5 py-3 bg-white rounded-xl outline outline-[1.54px] outline-zinc-200 inline-flex justify-between items-center">
                                        <div className="self-stretch px-2.5 pb-[3.07px] inline-flex flex-col justify-center items-start">
                                            <div className="inline-flex justify-start items-center gap-4">
                                                <div className="w-80 text-zinc-900 text-sm font-normal font-['Inter'] leading-5">Département 1</div>
                                            </div>
                                        </div>
                                        <ChevronDownBlue />
                                    </div>

                                    {/* Training Items */}
                                    <div className="self-stretch flex flex-col justify-start items-start gap-2 overflow-hidden">
                                        <TrainingItem
                                            name="Nom du formation 1"
                                            checked={true}
                                            expanded={expandedTraining === 0}
                                            onToggle={() => setExpandedTraining(expandedTraining === 0 ? null : 0)}
                                            value={trainingInvestments['tech1'] || 0}
                                            onChange={(val) => handleTrainingChange('tech1', val)}
                                        />
                                        <TrainingItem
                                            name="Nom du formation 2"
                                            checked={false}
                                            expanded={expandedTraining === 1}
                                            onToggle={() => setExpandedTraining(expandedTraining === 1 ? null : 1)}
                                            value={trainingInvestments['tech2'] || 0}
                                            onChange={(val) => handleTrainingChange('tech2', val)}
                                        />
                                        <TrainingItem
                                            name="Nom du formation 3"
                                            checked={true}
                                            expanded={expandedTraining === 2}
                                            onToggle={() => setExpandedTraining(expandedTraining === 2 ? null : 2)}
                                            value={trainingInvestments['tech3'] || 0}
                                            onChange={(val) => handleTrainingChange('tech3', val)}
                                        />
                                    </div>
                                </FormationAccordion>

                                <FormationAccordion
                                    title="Formations managériales"
                                    isExpanded={expandedFormation === 'managériales'}
                                    onToggle={() => setExpandedFormation(expandedFormation === 'managériales' ? null : 'managériales')}
                                >
                                    {/* Department Dropdown */}
                                    <div className="self-stretch h-12 min-h-12 px-2.5 py-3 bg-white rounded-xl outline outline-[1.54px] outline-zinc-200 inline-flex justify-between items-center">
                                        <div className="self-stretch px-2.5 pb-[3.07px] inline-flex flex-col justify-center items-start">
                                            <div className="inline-flex justify-start items-center gap-4">
                                                <div className="w-80 text-zinc-900 text-sm font-normal font-['Inter'] leading-5">Département 1</div>
                                            </div>
                                        </div>
                                        <ChevronDownBlue />
                                    </div>

                                    {/* Training Items */}
                                    <div className="self-stretch flex flex-col justify-start items-start gap-2 overflow-hidden">
                                        <TrainingItem
                                            name="Nom du formation 1"
                                            checked={true}
                                            expanded={expandedTraining === 3}
                                            onToggle={() => setExpandedTraining(expandedTraining === 3 ? null : 3)}
                                            hasCertification={false}
                                            value={trainingInvestments['mg1'] || 0}
                                            onChange={(val) => handleTrainingChange('mg1', val)}
                                        />
                                        <TrainingItem
                                            name="Nom du formation 2"
                                            checked={false}
                                            expanded={expandedTraining === 4}
                                            onToggle={() => setExpandedTraining(expandedTraining === 4 ? null : 4)}
                                            hasCertification={false}
                                            value={trainingInvestments['mg2'] || 0}
                                            onChange={(val) => handleTrainingChange('mg2', val)}
                                        />
                                    </div>
                                </FormationAccordion>

                                <CollapsedFormationAccordion title="Formations softskills" />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

/* ─── Main Panel ─── */
const PersonnelManagementPanel = ({ isOpen, onClose, members = [] }) => {
    const [expandedCards, setExpandedCards] = useState({ 0: true });

    // Multi-member state
    const [memberDecisions, setMemberDecisions] = useState({});

    const handleSalaryChange = (index, newValue) => {
        setMemberDecisions(prev => ({
            ...prev,
            [index]: {
                ...prev[index],
                salary: newValue
            }
        }));
    };

    const handleTrainingInvestmentChange = (index, trainingId, newValue) => {
        setMemberDecisions(prev => ({
            ...prev,
            [index]: {
                ...prev[index],
                trainingInvestments: {
                    ...(prev[index]?.trainingInvestments || {}),
                    [trainingId]: newValue
                }
            }
        }));
    };

    const toggleCard = (index) => {
        setExpandedCards(prev => ({ ...prev, [index]: !prev[index] }));
    };

    const displayMembers = members.length > 0 ? members : [
        { name: 'Lucien Montague', avatar: 'https://i.pravatar.cc/150?img=1', dept: 'Département 1', role: 'Technical Lead', salary: '1111' },
        { name: 'Lucien Montague', avatar: 'https://i.pravatar.cc/150?img=2', dept: 'Département 2', role: 'Developer', salary: '2222' },
    ];

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
            <div className="w-[602px] fixed right-0 top-0 h-full z-50 bg-white rounded-2xl shadow-[0px_2px_30px_0px_rgba(0,0,0,0.22),0px_0px_15px_0px_rgba(0,0,0,0.06),inset_0px_0px_1px_0px_rgba(255,255,255,0.15)] inline-flex flex-col justify-start items-start gap-2 overflow-hidden">
                {/* Header */}
                <div className="self-stretch pl-6 pr-36 pt-6 rounded-tl-2xl rounded-tr-2xl inline-flex justify-start items-center">
                    <div className="inline-flex flex-col justify-start items-start">
                        <div className="text-zinc-900 text-lg font-normal font-['Inter'] leading-7">Promotion des membres de l&apos;équipe</div>
                        <div className="text-zinc-500 text-sm font-normal font-['Inter'] leading-5">Listes des membres</div>
                    </div>
                </div>

                {/* Divider */}
                <div className="self-stretch h-px bg-zinc-100" />

                {/* Content */}
                <div className="self-stretch flex-1 px-4 flex flex-col justify-between items-start overflow-y-auto">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                        {displayMembers.map((member, index) => (
                            <MemberCard
                                key={index}
                                name={member.name}
                                avatar={member.avatar}
                                isExpanded={!!expandedCards[index]}
                                onToggle={() => toggleCard(index)}
                                currentDept={member.dept}
                                currentRole={member.role}
                                currentSalary={member.salary}
                                salaryValue={memberDecisions[index]?.salary || member.salary}
                                onSalaryChange={(val) => handleSalaryChange(index, val)}
                                trainingInvestments={memberDecisions[index]?.trainingInvestments || {}}
                                onTrainingInvestmentChange={(tid, val) => handleTrainingInvestmentChange(index, tid, val)}
                            />
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="self-stretch p-2.5 inline-flex justify-start items-start gap-2.5">
                        <button onClick={onClose} className="w-52 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#126296] flex justify-center items-center gap-2 hover:bg-blue-50 transition-colors">
                            <span className="text-[#126296] text-base font-semibold font-['Inter'] leading-6">Annuler</span>
                        </button>
                        <button className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl flex justify-center items-center gap-2 hover:bg-[#126296] transition-colors">
                            <span className="text-white text-base font-semibold font-['Inter'] leading-6">Confirmer</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PersonnelManagementPanel;

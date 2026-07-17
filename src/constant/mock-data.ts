export type FlightBadge = 'Cheapest' | 'Fastest' | 'Best Value';

export type Flight = {
  id: string;
  airline: string;
  airlineCode: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  stops: number;
  stopNote?: string;
  price: number;
  currency: string;
  date: string;
  cabin: string;
  badges: FlightBadge[];
  insight?: string;
  insightTone?: 'positive' | 'neutral';
};

export type InboxItem = {
  id: string;
  flightId: string;
  airline: string;
  airlineCode: string;
  title: string;
  meta: string;
  delta?: { direction: 'down' | 'up'; text: string };
  unread: boolean;
};

export type InboxGroup = {
  date: string;
  items: InboxItem[];
};

export type TripStatus = 'watching' | 'ready' | 'booked' | 'completed';

export type Trip = {
  id: string;
  airline: string;
  airlineCode: string;
  fromCode: string;
  toCode: string;
  date: string;
  price: number;
  delta?: { direction: 'down' | 'up'; text: string };
  updated: string;
  status: TripStatus;
};

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString('en-NG')}`;

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'f1',
    airline: 'Air Peace',
    airlineCode: 'AP',
    fromCode: 'LOS',
    fromCity: 'Lagos',
    toCode: 'ABV',
    toCity: 'Abuja',
    departTime: '08:45',
    arriveTime: '10:05',
    duration: '1h 20m',
    stops: 0,
    price: 124500,
    currency: 'NGN',
    date: 'Fri, Jul 17',
    cabin: 'Economy',
    badges: ['Cheapest', 'Best Value'],
    insight: '₦8,000 cheaper than yesterday',
    insightTone: 'positive',
  },
  {
    id: 'f2',
    airline: 'Ibom Air',
    airlineCode: 'IA',
    fromCode: 'LOS',
    fromCity: 'Lagos',
    toCode: 'ABV',
    toCity: 'Abuja',
    departTime: '07:15',
    arriveTime: '08:30',
    duration: '1h 15m',
    stops: 0,
    price: 138200,
    currency: 'NGN',
    date: 'Fri, Jul 17',
    cabin: 'Economy',
    badges: ['Fastest'],
  },
];

export const MOCK_INBOX: InboxGroup[] = [
  {
    date: 'Wednesday, Jul 15',
    items: [
      {
        id: 'i1',
        flightId: 'f1',
        airline: 'Air Peace',
        airlineCode: 'AP',
        title: 'Lagos → Abuja from ₦124,500',
        meta: 'Air Peace · Jul 17 · Non-stop',
        delta: { direction: 'down', text: 'price dropped ₦8,000' },
        unread: true,
      },
      {
        id: 'i2',
        flightId: 'f2',
        airline: 'British Airways',
        airlineCode: 'BA',
        title: 'Lagos → London from ₦682,500',
        meta: 'British Airways · Dec 14 · 1 stop',
        delta: { direction: 'down', text: 'price dropped ₦45,000' },
        unread: true,
      },
      {
        id: 'i3',
        flightId: 'f1',
        airline: 'Ibom Air',
        airlineCode: 'IA',
        title: 'New match on your watched route',
        meta: 'Ibom Air · LOS → ABV · Jul 17 · Non-stop',
        unread: true,
      },
    ],
  },
  {
    date: 'Tuesday, Jul 14',
    items: [
      {
        id: 'i4',
        flightId: 'f2',
        airline: 'Qatar Airways',
        airlineCode: 'QR',
        title: 'Fare expiring: Lagos → Doha',
        meta: 'Qatar Airways · Aug 2 · Non-stop · fare held until Jul 16',
        unread: true,
      },
      {
        id: 'i5',
        flightId: 'f1',
        airline: 'Emirates',
        airlineCode: 'EK',
        title: 'Lagos → Dubai from ₦890,000',
        meta: 'Emirates · Sep 9 · Non-stop',
        delta: { direction: 'up', text: 'price rose ₦12,000' },
        unread: false,
      },
      {
        id: 'i6',
        flightId: 'f1',
        airline: 'NaijaFlight',
        airlineCode: 'NF',
        title: 'Flying 2 days later saves ₦60,000',
        meta: 'Suggestion for your Lagos → London trip',
        unread: false,
      },
    ],
  },
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1',
    airline: 'Air Peace',
    airlineCode: 'AP',
    fromCode: 'LOS',
    toCode: 'ABV',
    date: 'Jul 17',
    price: 124500,
    delta: { direction: 'down', text: '₦8,000' },
    updated: '2h ago',
    status: 'watching',
  },
  {
    id: 't2',
    airline: 'British Airways',
    airlineCode: 'BA',
    fromCode: 'LOS',
    toCode: 'LHR',
    date: 'Dec 14',
    price: 682500,
    delta: { direction: 'down', text: '₦45,000' },
    updated: '5h ago',
    status: 'watching',
  },
  {
    id: 't3',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    fromCode: 'LOS',
    toCode: 'DOH',
    date: 'Aug 2',
    price: 754000,
    updated: '1d ago',
    status: 'ready',
  },
  {
    id: 't4',
    airline: 'Ibom Air',
    airlineCode: 'IA',
    fromCode: 'ABV',
    toCode: 'LOS',
    date: 'Jun 28',
    price: 118000,
    updated: '2w ago',
    status: 'booked',
  },
  {
    id: 't5',
    airline: 'Air Peace',
    airlineCode: 'AP',
    fromCode: 'LOS',
    toCode: 'PHC',
    date: 'May 12',
    price: 96400,
    updated: '2mo ago',
    status: 'completed',
  },
];

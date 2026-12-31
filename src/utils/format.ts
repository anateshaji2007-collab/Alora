export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export interface PinEstimate {
  serviceable: boolean;
  regionLabel: string;
  minDays: number;
  maxDays: number;
  windowLabel: string;
  codAvailable: boolean;
}

export function estimateDeliveryByPin(pin: string): PinEstimate | null {
  const cleaned = pin.trim();
  if (!/^[1-9]\d{5}$/.test(cleaned)) {
    return null;
  }

  const first = Number(cleaned[0]);
  const prefix2 = Number(cleaned.slice(0, 2));

  // Major metro hubs (fast delivery)
  const isMetro =
    prefix2 === 11 || // Delhi
    prefix2 === 40 || // Mumbai
    prefix2 === 56 || // Bengaluru
    prefix2 === 50 || // Hyderabad
    prefix2 === 60 || // Chennai
    prefix2 === 70 || // Kolkata
    prefix2 === 41 || // Pune
    prefix2 === 38; // Ahmedabad

  if (isMetro) {
    return {
      serviceable: true,
      regionLabel: 'Metro Express Zone',
      minDays: 2,
      maxDays: 3,
      windowLabel: getDateRangeLabel(2, 3),
      codAvailable: true,
    };
  }

  if (first >= 1 && first <= 6) {
    return {
      serviceable: true,
      regionLabel: 'Standard Home Delivery Zone',
      minDays: 4,
      maxDays: 5,
      windowLabel: getDateRangeLabel(4, 5),
      codAvailable: true,
    };
  }

  return {
    serviceable: true,
    regionLabel: 'Extended Dispatch Zone',
    minDays: 5,
    maxDays: 7,
    windowLabel: getDateRangeLabel(5, 7),
    codAvailable: true,
  };
}

function getDateRangeLabel(minDays: number, maxDays: number): string {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() + minDays);
  const end = new Date(now);
  end.setDate(now.getDate() + maxDays);
  const fmt = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  return `${fmt.format(start)} – ${fmt.format(end)}`;
}

export function generateOrderId(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `ALR-${num}`;
}

import { Clock, Store, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import haversine from 'haversine-distance';

const STORE_LOCATION = {
  latitude: 10.754027,
  longitude: 106.663874,
  address: 'Kho lạnh Quận 5, TP. Hồ Chí Minh',
};

export function useCurrentLocation() {
  const [location, setLocation] = useState<string>('Nội thành TP.HCM');
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const { latitude, longitude } = pos.coords;
          setLocation(`${latitude.toFixed(3)}, ${longitude.toFixed(3)}`);
          setCoords({ latitude, longitude });
        },
        () => setLocation('Nội thành TP.HCM')
      );
    }
  }, []);

  return { location, coords };
}

export function calculateShippingFee(userCoords: { latitude: number; longitude: number } | null) {
  if (!userCoords) return null;
  const distance = haversine(userCoords, STORE_LOCATION) / 1000;
  if (distance <= 3) return 15000;
  if (distance <= 7) return 25000;
  return 35000;
}

export function usePageLoading() {
  return false;
}

export default function MarketInfo() {
  const { coords } = useCurrentLocation();
  const [time, setTime] = useState<string>('');
  const shippingFee = calculateShippingFee(coords);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, '0');
      const m = now.getMinutes().toString().padStart(2, '0');
      const d = now.getDate().toString().padStart(2, '0');
      const mo = (now.getMonth() + 1).toString().padStart(2, '0');
      setTime(`${h}:${m} • ${d}/${mo}/${now.getFullYear()}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card-3d p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-[#A7BF5E] border border-[#252721] text-[#252721] flex items-center justify-center shadow-[0_2px_0_#252721] shrink-0">
          <Store size={20} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-base font-extrabold text-stone-900 dark:text-white">
              GreenMart Fresh Hub
            </h2>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
              Giao 2H
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            <MapPin size={13} className="text-emerald-600 shrink-0" />
            <span>{STORE_LOCATION.address}</span>
            {shippingFee !== null && (
              <span>• Ship dự kiến {shippingFee.toLocaleString('vi-VN')}₫</span>
            )}
          </div>
        </div>
      </div>

      <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F3F2EC] dark:bg-white/6 border border-stone-200/80 dark:border-white/10 text-xs font-bold text-stone-700 dark:text-stone-200">
        <Clock size={14} className="text-emerald-600" />
        <span>{time}</span>
      </div>
    </div>
  );
}

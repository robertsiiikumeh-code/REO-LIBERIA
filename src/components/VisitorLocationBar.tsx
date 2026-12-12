import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Globe, Loader2, LocateFixed, MapPin, RefreshCw } from 'lucide-react';

interface LocationInfo {
  label: string;
  latitude?: number;
  longitude?: number;
  accuracyMeters?: number;
  source: 'gps' | 'ip';
}

function formatCoordinate(value: number, positiveDir: 'N' | 'E', negativeDir: 'S' | 'W'): string {
  const dir = value >= 0 ? positiveDir : negativeDir;
  return `${Math.abs(value).toFixed(4)}° ${dir}`;
}

async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
        lat
      )}&longitude=${encodeURIComponent(lon)}&localityLanguage=en`
    );
    if (res.ok) {
      const data = await res.json();
      const parts = [data.city || data.locality, data.principalSubdivision, data.countryName].filter(
        Boolean
      );
      const uniqueParts = parts.filter((part, idx) => parts.indexOf(part) === idx);
      if (uniqueParts.length > 0) {
        return uniqueParts.join(', ');
      }
    }
  } catch {
    // Fall back to formatted coordinates below
  }

  return `${formatCoordinate(lat, 'N', 'S')}, ${formatCoordinate(lon, 'E', 'W')}`;
}

async function fetchApproximateLocation(): Promise<LocationInfo | null> {
  const endpoints = [
    async () => {
      const res = await fetch('https://ipwho.is/');
      if (!res.ok) return null;
      const data = await res.json();
      if (data.success === false) return null;
      const parts = [data.city, data.region, data.country].filter(Boolean);
      const uniqueParts = parts.filter((part, idx) => parts.indexOf(part) === idx);
      if (uniqueParts.length === 0) return null;
      return {
        label: uniqueParts.join(', '),
        latitude: typeof data.latitude === 'number' ? data.latitude : undefined,
        longitude: typeof data.longitude === 'number' ? data.longitude : undefined,
        source: 'ip' as const,
      };
    },
    async () => {
      const res = await fetch('https://ipapi.co/json/');
      if (!res.ok) return null;
      const data = await res.json();
      if (data.error) return null;
      const parts = [data.city, data.region, data.country_name].filter(Boolean);
      const uniqueParts = parts.filter((part, idx) => parts.indexOf(part) === idx);
      if (uniqueParts.length === 0) return null;
      return {
        label: uniqueParts.join(', '),
        latitude: typeof data.latitude === 'number' ? data.latitude : undefined,
        longitude: typeof data.longitude === 'number' ? data.longitude : undefined,
        source: 'ip' as const,
      };
    },
  ];

  for (const lookup of endpoints) {
    try {
      const result = await lookup();
      if (result) return result;
    } catch {
      // Try next provider
    }
  }
  return null;
}

export default function VisitorLocationBar() {
  const [location, setLocation] = useState<LocationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const requestGpsLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setErrorMessage('GPS is not supported by your browser.');
      return;
    }

    setGpsLoading(true);
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const label = await reverseGeocode(latitude, longitude);
        setLocation({
          label,
          latitude,
          longitude,
          accuracyMeters: Math.round(accuracy),
          source: 'gps',
        });
        setGpsLoading(false);
        setLoading(false);
      },
      (err) => {
        setGpsLoading(false);
        setLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMessage('GPS permission denied — showing approximate location.');
        } else if (err.code === err.TIMEOUT) {
          setErrorMessage('GPS request timed out. Please try again.');
        } else {
          setErrorMessage('Unable to retrieve GPS signal right now.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      }
    );
  }, []);

  useEffect(() => {
    let active = true;

    async function initLocation() {
      // Check if GPS permission is already granted; if so, fetch precise GPS immediately
      if (typeof navigator !== 'undefined' && 'permissions' in navigator && navigator.permissions?.query) {
        try {
          const status = await navigator.permissions.query({
            name: 'geolocation' as PermissionName,
          });
          if (active && status.state === 'granted') {
            requestGpsLocation();
            return;
          }
        } catch {
          // Permissions API not supported for geolocation in some browsers
        }
      }

      const approx = await fetchApproximateLocation();
      if (active) {
        if (approx) {
          setLocation(approx);
        }
        setLoading(false);
      }
    }

    initLocation();
    return () => {
      active = false;
    };
  }, [requestGpsLocation]);

  const coordsText =
    location?.latitude !== undefined && location?.longitude !== undefined
      ? `${formatCoordinate(location.latitude, 'N', 'S')}, ${formatCoordinate(
          location.longitude,
          'E',
          'W'
        )}`
      : null;

  const mapsUrl =
    location?.latitude !== undefined && location?.longitude !== undefined
      ? `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
      : null;

  return (
    <div className="border-b border-white/10 bg-[#0D2B24] pt-[env(safe-area-inset-top)] text-[#FBF9F5]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E09F3E]">
            {location?.source === 'gps' ? (
              <LocateFixed className="h-3.5 w-3.5" />
            ) : (
              <Globe className="h-3.5 w-3.5" />
            )}
            {location?.source === 'gps' ? 'Live GPS' : 'Your Location'}
          </span>

          {loading || gpsLoading ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-100/85">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#E09F3E]" />
              {gpsLoading ? 'Detecting precise GPS location...' : 'Detecting where you are browsing from...'}
            </span>
          ) : location ? (
            <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-emerald-50">
              <span>
                Browsing from:{' '}
                <strong className="font-semibold text-white">{location.label}</strong>
              </span>
              {coordsText && (
                <span className="hidden font-mono text-[11px] text-emerald-200/80 sm:inline">
                  ({coordsText}
                  {location.source === 'gps' && location.accuracyMeters
                    ? ` • ±${location.accuracyMeters}m`
                    : ' • Approx.'}
                  )
                </span>
              )}
            </span>
          ) : (
            <span className="text-emerald-100/80">
              Location not detected yet — click Use GPS to see where you are browsing from.
            </span>
          )}

          {errorMessage && (
            <span className="text-[11px] text-amber-300">{errorMessage}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-[11px] font-medium text-emerald-100 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <MapPin className="h-3 w-3 text-[#E09F3E]" />
              Map
              <ExternalLink className="h-2.5 w-2.5 opacity-75" />
            </a>
          )}

          <button
            type="button"
            onClick={requestGpsLocation}
            disabled={gpsLoading}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#155E4B] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#C86D2D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {location?.source === 'gps' ? (
              <RefreshCw className={`h-3 w-3 ${gpsLoading ? 'animate-spin' : ''}`} />
            ) : (
              <LocateFixed className="h-3 w-3" />
            )}
            {location?.source === 'gps' ? 'Refresh GPS' : 'Use Precise GPS'}
          </button>
        </div>
      </div>
    </div>
  );
}

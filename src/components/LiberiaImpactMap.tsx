import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, GraduationCap, MapPin, School } from 'lucide-react';
import { COUNTY_IMPACTS, type CountyImpact } from '../data/featuresData';

export default function LiberiaImpactMap() {
  const [selected, setSelected] = useState<CountyImpact>(COUNTY_IMPACTS[0]);

  return (
    <div className="mt-12 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F3E]">
            Interactive County Impact Map
          </span>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl">
            Explore Our Footprint Across Liberia
          </h3>
        </div>
        <p className="text-xs text-emerald-100/75 sm:text-sm">
          Select any highlighted county marker or pill to inspect verified outreach data.
        </p>
      </div>

      <div className="mt-7 grid items-center gap-8 lg:grid-cols-12">
        {/* Stylized Interactive SVG Map of Liberia */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#081C17]/70 p-4">
            <svg
              viewBox="0 0 420 340"
              className="mx-auto h-auto w-full max-w-md"
              role="img"
              aria-label="Interactive map of REO-LIBERIA county impact across Liberia"
            >
              {/* Stylized Liberia Silhouette */}
              <path
                d="M115,135 L155,85 L195,42 L238,52 L255,95 L292,115 L312,155 L345,195 L368,248 L352,295 L310,305 L268,278 L232,255 L190,228 L145,196 L108,168 Z"
                fill="#124337"
                stroke="#E09F3E"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Subtle ocean & border guide lines */}
              <text
                x="56"
                y="265"
                fill="#E3F1EC"
                fillOpacity="0.35"
                fontSize="11"
                fontFamily="monospace"
                letterSpacing="2"
              >
                ATLANTIC OCEAN
              </text>

              {/* Connecting lines from HQ (Montserrado) to other hubs */}
              {COUNTY_IMPACTS.slice(1).map((county) => (
                <line
                  key={`line-${county.id}`}
                  x1={COUNTY_IMPACTS[0].cx}
                  y1={COUNTY_IMPACTS[0].cy}
                  x2={county.cx}
                  y2={county.cy}
                  stroke={selected.id === county.id ? '#E09F3E' : '#E3F1EC'}
                  strokeOpacity={selected.id === county.id ? '0.85' : '0.2'}
                  strokeWidth={selected.id === county.id ? '2' : '1'}
                  strokeDasharray="4 4"
                />
              ))}

              {/* County Interactive Markers */}
              {COUNTY_IMPACTS.map((county) => {
                const isActive = selected.id === county.id;
                return (
                  <g
                    key={county.id}
                    onClick={() => setSelected(county)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${county.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(county);
                      }
                    }}
                  >
                    {isActive && (
                      <circle
                        cx={county.cx}
                        cy={county.cy}
                        r="18"
                        fill="#E09F3E"
                        fillOpacity="0.22"
                      />
                    )}
                    <circle
                      cx={county.cx}
                      cy={county.cy}
                      r={isActive ? '9' : '6.5'}
                      fill={isActive ? '#E09F3E' : '#FBF9F5'}
                      stroke="#0D2B24"
                      strokeWidth="2.5"
                    />
                    <text
                      x={county.cx + 12}
                      y={county.cy + 4}
                      fill={isActive ? '#FBF0DA' : '#E3F1EC'}
                      fontSize={isActive ? '12' : '10.5'}
                      fontWeight={isActive ? '700' : '500'}
                    >
                      {county.name.replace(' County', '')}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Quick County Selector Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {COUNTY_IMPACTS.map((county) => (
                <button
                  key={county.id}
                  type="button"
                  onClick={() => setSelected(county)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    selected.id === county.id
                      ? 'bg-[#E09F3E] text-[#0D2B24]'
                      : 'border border-white/15 bg-white/5 text-emerald-100/85 hover:bg-white/15'
                  }`}
                >
                  {county.name.replace(' County', '')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected County Detail Card */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-white/15 bg-[#081C17]/80 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E09F3E]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E09F3E]">
                <MapPin className="h-3.5 w-3.5" />
                {selected.capital}
              </span>
              <span className="font-mono text-xs text-emerald-200/70">Active Corridor</span>
            </div>

            <h4 className="mt-4 font-serif text-2xl font-bold text-white">{selected.name}</h4>
            <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/85">
              {selected.highlight}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <GraduationCap className="h-4 w-4 text-[#E09F3E]" />
                <p className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
                  {selected.students.toLocaleString()}+
                </p>
                <p className="text-[11px] text-emerald-100/70">Students</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <School className="h-4 w-4 text-[#E09F3E]" />
                <p className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
                  {selected.schools}
                </p>
                <p className="text-[11px] text-emerald-100/70">Partner Schools</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <BarChart3 className="h-4 w-4 text-[#E09F3E]" />
                <p className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
                  {selected.evaluations}
                </p>
                <p className="text-[11px] text-emerald-100/70">M&amp;E Audits</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-200/70">
                Active Programs in {selected.name.replace(' County', '')}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selected.programs.map((prog) => (
                  <span
                    key={prog}
                    className="rounded-full border border-emerald-300/25 bg-[#155E4B]/50 px-3 py-1 text-xs font-semibold text-emerald-100"
                  >
                    {prog}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <Link
                to={`/contact?tab=register`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E09F3E] hover:underline"
              >
                Partner or enroll a school in {selected.name.replace(' County', '')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

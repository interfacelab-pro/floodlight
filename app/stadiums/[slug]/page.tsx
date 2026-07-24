import type { Metadata } from "next";
import { getStadiumBySlug, getStadiums } from "@/lib/stadiums";
import { notFound } from "next/navigation";
import type { StadiumSpot, SpotType, SpotPhase, PriceTier, CrowdLevel } from "@/lib/stadiums";
import {
  Beer,
  Utensils,
  Flag,
  ShoppingBag,
  Bus,
  Moon,
  Landmark,
  Flame,
  Users,
  Star,
  Clock,
  CheckCircle,
  Trophy,
  MapPin,
  ArrowLeft,
  Building2,
  Music,
} from "lucide-react";

export const revalidate = 3600;

export async function generateStaticParams() {
  const stadiums = await getStadiums();
  return stadiums.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stadium = await getStadiumBySlug(slug);
  if (!stadium) return { title: "Stadium Not Found — Floodlight" };

  const ogUrl = `/api/og?type=article&title=${encodeURIComponent(stadium.name + " Fan Guide")}&date=${encodeURIComponent(stadium.city + ", " + stadium.country)}&category=Stadium+Guide`;
  return {
    title: `${stadium.name} Fan Guide — Floodlight`,
    description: `${stadium.description.slice(0, 155)}`,
    alternates: { canonical: `https://playfloodlight.com/stadiums/${slug}` },
    openGraph: {
      title: `${stadium.name} Fan Guide — Floodlight`,
      description: `${stadium.description.slice(0, 155)}`,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${stadium.name} Fan Guide — Floodlight`,
      images: [ogUrl],
    },
  };
}

const phaseConfig: Record<SpotPhase, { label: string; icon: string; color: string }> = {
  pre_match: { label: "Before the Match", icon: "before", color: "text-amber-400" },
  post_match: { label: "After the Match", icon: "after", color: "text-indigo-400" },
  anytime: { label: "Good Anytime", icon: "anytime", color: "text-stone-400" },
};

const typeConfig: Record<SpotType, { label: string }> = {
  bar: { label: "Bar" },
  restaurant: { label: "Restaurant" },
  fan_zone: { label: "Fan Zone" },
  merch: { label: "Merch" },
  transport: { label: "Transport" },
  nightlife: { label: "Nightlife" },
  attraction: { label: "Attraction" },
  tailgate: { label: "Tailgate" },
  meetup: { label: "Meetup" },
};

const priceLabels: Record<PriceTier, string> = {
  "$": "Budget-friendly",
  "$$": "Mid-range",
  "$$$": "Upscale",
  "$$$$": "Fine dining",
};

const crowdLabels: Record<CrowdLevel, string> = {
  quiet: "Usually quiet",
  moderate: "Moderate crowd",
  busy: "Gets busy",
  packed: "Expect crowds",
};

const crowdColors: Record<CrowdLevel, string> = {
  quiet: "text-green-400",
  moderate: "text-yellow-400",
  busy: "text-orange-400",
  packed: "text-red-400",
};

function SpotIcon({ type }: { type: SpotType }) {
  const icons: Record<SpotType, React.ReactNode> = {
    bar: <Beer className="h-5 w-5 text-stone-400" />,
    restaurant: <Utensils className="h-5 w-5 text-stone-400" />,
    fan_zone: <Flag className="h-5 w-5 text-stone-400" />,
    merch: <ShoppingBag className="h-5 w-5 text-stone-400" />,
    transport: <Bus className="h-5 w-5 text-stone-400" />,
    nightlife: <Music className="h-5 w-5 text-stone-400" />,
    attraction: <Landmark className="h-5 w-5 text-stone-400" />,
    tailgate: <Flame className="h-5 w-5 text-stone-400" />,
    meetup: <Users className="h-5 w-5 text-stone-400" />,
  };

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-2)]">
      {icons[type]}
    </div>
  );
}

function SpotCard({ spot }: { spot: StadiumSpot }) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors duration-200 hover:border-[var(--line-strong)]">
      <SpotIcon type={spot.type} />
      <div className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">{spot.name}</h3>
            <span className="text-[11px] uppercase tracking-wide text-stone-400">
              {typeConfig[spot.type]?.label ?? spot.type}
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-stone-400">{spot.description}</p>

        <div className="mt-3 flex flex-col gap-1.5 text-[11px] text-stone-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1.5">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {spot.distance}
            </span>
            {spot.priceTier && (
              <span className="flex items-center gap-1">
                {spot.priceTier} · {priceLabels[spot.priceTier]}
              </span>
            )}
            {spot.crowdLevel && (
              <span className={`flex items-center gap-1 ${crowdColors[spot.crowdLevel]}`}>
                <Users className="h-3.5 w-3.5" />
                {crowdLabels[spot.crowdLevel]}
              </span>
            )}
            {spot.hours && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {spot.hours}
              </span>
            )}
            {spot.rating && (
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="h-3.5 w-3.5 fill-current" />
                {spot.rating}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="truncate text-[11px] text-stone-600">{spot.address}</span>
            {spot.mapLink && (
              <a
                href={spot.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[11px] font-medium text-stone-400 underline decoration-stone-600 underline-offset-2 transition-colors hover:text-stone-200 hover:decoration-stone-400"
              >
                View map
              </a>
            )}
          </div>
        </div>
      </div>
  );
}

export default async function StadiumDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const stadium = await getStadiumBySlug(slug);

  if (!stadium) notFound();

  const preMatch = stadium.spots.filter((s) => s.phase === "pre_match" && s.type !== "transport" && s.type !== "fan_zone").sort((a, b) => a.sortOrder - b.sortOrder);
  const postMatch = stadium.spots.filter((s) => s.phase === "post_match" && s.type !== "transport" && s.type !== "fan_zone").sort((a, b) => a.sortOrder - b.sortOrder);
  const anytime = stadium.spots.filter((s) => s.phase === "anytime" && s.type !== "fan_zone").sort((a, b) => a.sortOrder - b.sortOrder);
  const transport = stadium.spots.filter((s) => s.type === "transport").sort((a, b) => a.sortOrder - b.sortOrder);

  const mapEmbedUrl = `https://www.google.com/maps?q=${stadium.lat},${stadium.lng}&z=14&output=embed`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "StadiumOrArena",
            name: stadium.name,
            description: stadium.description.slice(0, 200),
            address: {
              "@type": "PostalAddress",
              streetAddress: stadium.address,
              addressLocality: stadium.city,
              addressCountry: stadium.country,
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: stadium.lat,
              longitude: stadium.lng,
            },
            capacity: stadium.capacity,
            url: `https://playfloodlight.com/stadiums/${stadium.slug}`,
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="mb-4">
        <a
          href="/stadiums"
          className="inline-flex items-center gap-1 text-xs text-stone-400 transition-colors hover:text-stone-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Stadiums
        </a>
      </div>

      {/* Hero */}
      <div className="mb-8 animate-fade-up">
        {stadium.imageUrl ? (
          <div className="relative mb-4 h-48 overflow-hidden rounded-2xl sm:h-64">
            <img src={stadium.imageUrl} alt={stadium.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
          </div>
        ) : (
          <div className="relative mb-4 h-32 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--surface-2)] to-[var(--surface)] sm:h-40">
            <div className="absolute inset-0 flex items-center justify-center">
              <Building2 className="h-20 w-20 text-[var(--line-strong)]" strokeWidth={1.2} />
            </div>
          </div>
        )}

        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-none tracking-tight text-[var(--foreground)] sm:text-3xl">
            {stadium.name}
          </h1>
          <p className="mt-1 text-sm text-stone-400">
            {stadium.city}, {stadium.country}
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-stone-400">{stadium.description}</p>

        <div className="mt-5 flex flex-col gap-2 text-xs text-stone-400">
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            Capacity: {stadium.capacity.toLocaleString()}
          </span>
          <span className="flex items-center gap-1.5">
            <Trophy className="h-4 w-4" />
            {stadium.matchesCount} matches hosted
          </span>
          <a
            href={`https://www.google.com/maps?q=${stadium.lat},${stadium.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-stone-400 underline decoration-stone-600 underline-offset-2 transition-colors hover:text-stone-200 hover:decoration-stone-400"
          >
            <MapPin className="h-4 w-4" />
            {stadium.address}
          </a>
        </div>
      </div>

      {/* Map */}
      <div className="mb-8 overflow-hidden rounded-2xl border border-[var(--line)]">
        <iframe
          src={mapEmbedUrl}
          className="w-full" style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) contrast(0.9)", height: "400px" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`${stadium.name} location map`}
        />
      </div>

      {/* Transport */}
      {transport.length > 0 && (
        <section className="mb-8">
          <div className="mb-4 flex items-start gap-2">
            <Bus className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-sky-400">Getting There & Away</h2>
              <p className="text-[11px] text-stone-400">Transport options to and from the stadium</p>
            </div>
          </div>
          <div className="space-y-3">
            {transport.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>
      )}

      {/* Sections */}
      {preMatch.length > 0 && (
        <section className="mb-8">
          <div className="mb-4 flex items-start gap-2">
            <Clock className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-amber-400">Before the Match</h2>
              <p className="text-[11px] text-stone-400">Bars, fan zones, and food spots near the stadium</p>
            </div>
          </div>
          <div className="space-y-3">
            {preMatch.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>
      )}

      {anytime.length > 0 && (
        <section className="mb-8">
          <div className="mb-4 flex items-start gap-2">
            <CheckCircle className="h-5 w-5 text-stone-400" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-400">Good Anytime</h2>
              <p className="text-[11px] text-stone-400">Attractions and spots worth visiting before or after</p>
            </div>
          </div>
          <div className="space-y-3">
            {anytime.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>
      )}

      {postMatch.length > 0 && (
        <section className="mb-8">
          <div className="mb-4 flex items-start gap-2">
            <Moon className="h-5 w-5 text-indigo-400" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-400">After the Match</h2>
              <p className="text-[11px] text-stone-400">Nightlife, late food, and safe transport options</p>
            </div>
          </div>
          <div className="space-y-3">
            {postMatch.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>
      )}

      {stadium.spots.length === 0 && (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm text-stone-400">
            The fan guide for this stadium is being assembled. Check back soon.
          </p>
        </div>
      )}
    </div>
  );
}

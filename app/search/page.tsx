import { Metadata } from "next"
import { RealScoutEmbed } from "components/RealScoutEmbed"
import { calendlyUrl } from "lib/calendly"

export const metadata: Metadata = {
  title: "Search North Las Vegas Homes | Property Search",
  description:
    "Search homes for sale in North Las Vegas, then book a showing or a free buyer consultation with Dr. Jan Duffy.",
  keywords: "North Las Vegas homes for sale, North Las Vegas property search, North Las Vegas real estate listings",
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Search North Las Vegas Homes</h1>
          <p className="text-lg text-gray-600 mb-6">
            Type a neighborhood, ZIP code or address to see the homes for sale right now.
          </p>
          <RealScoutEmbed tag="realscout-advanced-search" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Homes from $300K to $600K</h2>
        <p className="text-gray-600 mb-4">
          The newest Berkshire Hathaway HomeServices Nevada Properties listings in this price range.
        </p>
        <RealScoutEmbed
          tag="realscout-office-listings"
          attrs={{
            "sort-order": "NEWEST",
            "listing-status": "For Sale",
            "property-types": "SFR,MF,TC",
            "price-min": "300000",
            "price-max": "600000",
          }}
        />
      </section>

      <section className="bg-blue-600 text-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-3">Found a home you like?</h2>
          <p className="text-lg text-blue-100 mb-6">
            Pick a time to see it with Dr. Jan Duffy, or start with a free buyer consultation.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={calendlyUrl("showing", "button", "/search")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50"
            >
              Book a showing
            </a>
            <a
              href={calendlyUrl("buyer", "button", "/search")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border-2 border-white px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Book a free buyer consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

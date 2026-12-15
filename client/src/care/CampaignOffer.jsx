import { CheckIcon } from './icons'

// The promotional offer at the top of the form card. All text comes from the admin page.
export default function CampaignOffer({ offer }) {
  return (
    <div className="care-offer">
      {offer.label ? <p className="care-eyebrow">{offer.label}</p> : null}
      <h2 className="text-lg leading-snug font-bold text-balance sm:text-xl">{offer.title}</h2>
      {offer.subtitle ? <p className="mt-1 text-[13px] leading-snug text-neutral-700">{offer.subtitle}</p> : null}
      {offer.includes?.length ? (
        <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold">
          {offer.includes.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#8a6817]" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

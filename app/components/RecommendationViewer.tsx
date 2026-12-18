'use client'

import ModalShell from './ModalShell'
import { Linkedin } from './BrandIcons'
import { Recommendation } from '@/lib/types'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')

const Avatar = ({ rec }: { rec: Recommendation }) =>
  rec.avatar ? (
    // Small, already-sized thumbnails from R2; next/image adds nothing here.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={rec.avatar} alt={rec.name} className="w-14 h-14 rounded-full object-cover shrink-0" />
  ) : (
    <div className="w-14 h-14 rounded-full shrink-0 bg-gradient-to-br from-blue-500 to-blue-800 text-white flex items-center justify-center font-bold text-lg">
      {initials(rec.name)}
    </div>
  )

/** Photo, linked name, headline and relationship; shared by the card and the popup. */
export const RecommendationByline = ({ rec }: { rec: Recommendation }) => (
  <>
    <Avatar rec={rec} />
    <div className="flex-1 min-w-0">
      <h2 className="font-bold text-lg leading-tight text-gray-900 dark:text-gray-100">
        {rec.linkedin ? (
          <a href={rec.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0A66C2] hover:underline">
            {rec.name}
          </a>
        ) : (
          rec.name
        )}
      </h2>
      {rec.headline && <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug">{rec.headline}</p>}
      {(rec.date || rec.relationship) && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{[rec.date, rec.relationship].filter(Boolean).join(', ')}</p>
      )}
    </div>
  </>
)

/** The full recommendation in a popup window. */
export default function RecommendationViewer({ rec, onClose }: { rec: Recommendation; onClose: () => void }) {
  return (
    <ModalShell title="Recommendation" onClose={onClose} widthClassName="max-w-6xl">
      <div role="dialog" aria-label={`Recommendation from ${rec.name}`} className="p-6 overflow-y-auto max-h-[calc(90vh-60px)]">
        <header className="flex items-start gap-4">
          <RecommendationByline rec={rec} />
          <Linkedin className="w-5 h-5 shrink-0 text-[#0A66C2] dark:text-[#70B5F9]" />
        </header>
        <p className="mt-5 text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line">{rec.text}</p>
      </div>
    </ModalShell>
  )
}

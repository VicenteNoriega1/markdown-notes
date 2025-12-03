import { formatDistanceToNow } from 'date-fns'
import { Note } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface NoteCardProps {
  note: Note
  isSelected: boolean
  onClick: () => void
}

export function NoteCard({ note, isSelected, onClick }: NoteCardProps) {
  const preview = note.content.slice(0, 100).replace(/[#*`\[\]]/g, '').trim()
  const timeAgo = formatDistanceToNow(note.updatedAt, { addSuffix: true })

  return (
    <Card
      className={cn(
        "p-4 cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[0.995]",
        isSelected 
          ? "border-accent bg-accent/5 shadow-sm" 
          : "border-border hover:border-accent/50"
      )}
      onClick={onClick}
    >
      <div className="space-y-2">
        <h3 className="font-semibold text-foreground text-base line-clamp-1">
          {note.title || 'Untitled Note'}
        </h3>
        {preview && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {preview}...
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          {timeAgo}
        </p>
      </div>
    </Card>
  )
}

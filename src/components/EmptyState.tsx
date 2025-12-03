import { Note, Plus } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  onNewNote: () => void
  isSearch?: boolean
}

export function EmptyState({ onNewNote, isSearch }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <Note size={64} className="text-muted-foreground mb-4" weight="thin" />
      <h2 className="text-2xl font-semibold mb-2">
        {isSearch ? 'No notes found' : 'No notes yet'}
      </h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        {isSearch
          ? 'Try adjusting your search query'
          : 'Start capturing your thoughts and ideas with markdown-formatted notes'}
      </p>
      {!isSearch && (
        <Button onClick={onNewNote}>
          <Plus className="mr-2" />
          Create Your First Note
        </Button>
      )}
    </div>
  )
}

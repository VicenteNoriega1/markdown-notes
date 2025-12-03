import { useState, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { Note } from '@/lib/types'
import { NoteCard } from '@/components/NoteCard'
import { NoteEditor } from '@/components/NoteEditor'
import { EmptyState } from '@/components/EmptyState'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Plus, MagnifyingGlass } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'
import { toast, Toaster } from 'sonner'

function App() {
  const [notes, setNotes] = useKV<Note[]>('notes', [])
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredNotes = useMemo(() => {
    if (!notes) return []
    if (!searchQuery.trim()) return notes

    const query = searchQuery.toLowerCase()
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
    )
  }, [notes, searchQuery])

  const sortedNotes = useMemo(() => {
    return [...filteredNotes].sort((a, b) => b.updatedAt - a.updatedAt)
  }, [filteredNotes])

  const selectedNote = useMemo(() => {
    if (!notes) return undefined
    return notes.find((note) => note.id === selectedNoteId)
  }, [notes, selectedNoteId])

  const createNewNote = () => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      title: '',
      content: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }

    setNotes((currentNotes) => [newNote, ...(currentNotes || [])])
    setSelectedNoteId(newNote.id)
    setSearchQuery('')
    toast.success('New note created')
  }

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes((currentNotes) =>
      (currentNotes || []).map((note) =>
        note.id === id ? { ...note, ...updates } : note
      )
    )
  }

  const deleteNote = (id: string) => {
    setNotes((currentNotes) => (currentNotes || []).filter((note) => note.id !== id))
    setSelectedNoteId(null)
    toast.success('Note deleted')
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <Toaster position="top-right" />
      <header className="border-b border-border bg-card">
        <div className="px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">NoteMark</h1>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r border-border flex flex-col bg-card">
          <div className="p-4 space-y-3">
            <Button onClick={createNewNote} className="w-full">
              <Plus className="mr-2" />
              New Note
            </Button>
            <div className="relative">
              <MagnifyingGlass
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={18}
              />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Separator />

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {sortedNotes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  {searchQuery ? 'No notes found' : 'No notes yet'}
                </div>
              ) : (
                sortedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    isSelected={note.id === selectedNoteId}
                    onClick={() => setSelectedNoteId(note.id)}
                  />
                ))
              )}
            </div>
          </ScrollArea>
        </aside>

        <main className="flex-1 bg-background">
          {selectedNote ? (
            <NoteEditor
              note={selectedNote}
              onUpdate={updateNote}
              onDelete={deleteNote}
            />
          ) : (
            <EmptyState
              onNewNote={createNewNote}
              isSearch={searchQuery.length > 0}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
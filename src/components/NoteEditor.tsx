import { useState, useEffect, useRef, useCallback } from 'react'
import { marked } from 'marked'
import { Note } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Trash, Eye, PencilSimple } from '@phosphor-icons/react'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface NoteEditorProps {
  note: Note
  onUpdate: (id: string, updates: Partial<Note>) => void
  onDelete: (id: string) => void
}

export function NoteEditor({ note, onUpdate, onDelete }: NoteEditorProps) {
  const [isPreview, setIsPreview] = useState(false)
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const contentRef = useRef<HTMLTextAreaElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined)

  useEffect(() => {
    setTitle(note.title)
    setContent(note.content)
    setIsPreview(false)
  }, [note.id, note.title, note.content])

  const handleUpdate = useCallback(() => {
    if (title !== note.title || content !== note.content) {
      onUpdate(note.id, {
        title,
        content,
        updatedAt: Date.now(),
      })
    }
  }, [title, content, note.id, note.title, note.content, onUpdate])

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      handleUpdate()
    }, 500)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [handleUpdate])

  const handleDelete = () => {
    onDelete(note.id)
    setShowDeleteDialog(false)
  }

  const renderMarkdown = () => {
    return { __html: marked.parse(content) as string }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <Button
            variant={isPreview ? "ghost" : "secondary"}
            size="sm"
            onClick={() => setIsPreview(false)}
          >
            <PencilSimple className="mr-2" />
            Edit
          </Button>
          <Button
            variant={isPreview ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setIsPreview(true)}
          >
            <Eye className="mr-2" />
            Preview
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDeleteDialog(true)}
        >
          <Trash />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-8">
          {!isPreview ? (
            <div className="space-y-4">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title..."
                className="text-2xl font-bold border-0 focus-visible:ring-0 px-0 font-georgia"
              />
              <Textarea
                ref={contentRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your note... (Markdown supported)"
                className="min-h-[500px] border-0 focus-visible:ring-0 px-0 resize-none note-content"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold font-georgia">
                {title || 'Untitled Note'}
              </h1>
              <div
                className="note-content"
                dangerouslySetInnerHTML={renderMarkdown()}
              />
            </div>
          )}
        </div>
      </ScrollArea>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Note</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{title || 'Untitled Note'}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

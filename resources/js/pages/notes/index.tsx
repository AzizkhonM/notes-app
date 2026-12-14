import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

type Note = { id: number; title: string; body: string | null };

export default function NotesIndex({ notes }: { notes: Note[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const form = useForm({ title: '', body: '' });

    function submit(e: React.SyntheticEvent) {
        e.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setEditingId(null);
            },
        };

        if (editingId === null) {
            form.post('/notes', options);
        } else {
            form.put(`/notes/${editingId}`, options);
        }
    }

    function startEdit(note: Note) {
        setEditingId(note.id);
        form.setData({ title: note.title, body: note.body ?? '' });
    }

    function cancelEdit() {
        setEditingId(null);
        form.reset();
    }

    function remove(note: Note) {
        if (confirm(`Delete "${note.title}"?`)) {
            router.delete(`/notes/${note.id}`, { preserveScroll: true });
        }
    }

    return (
        <>
            <Head title="Notes" />
            <div className="mx-auto max-w-2xl space-y-6 p-6">
                <h1 className="text-2xl font-semibold">My notes</h1>

                <form onSubmit={submit} className="space-y-3 rounded border p-4">
                    <input
                        className="w-full rounded border p-2"
                        placeholder="Title"
                        value={form.data.title}
                        onChange={(e) => form.setData('title', e.target.value)}
                    />
                    {form.errors.title && (
                        <p className="text-sm text-red-600">{form.errors.title}</p>
                    )}
                    <textarea
                        className="w-full rounded border p-2"
                        placeholder="Text (optional)"
                        value={form.data.body}
                        onChange={(e) => form.setData('body', e.target.value)}
                    />
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded bg-black px-4 py-2 text-white"
                        >
                            {editingId === null ? 'Add note' : 'Save changes'}
                        </button>
                        {editingId !== null && (
                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="rounded border px-4 py-2"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>

                <ul className="space-y-3">
                    {notes.length === 0 && (
                        <li className="text-gray-500">No notes yet.</li>
                    )}
                    {notes.map((note) => (
                        <li key={note.id} className="rounded border p-4">
                            <h2 className="font-medium">{note.title}</h2>
                            {note.body && (
                                <p className="mt-1 whitespace-pre-wrap text-sm">
                                    {note.body}
                                </p>
                            )}
                            <div className="mt-3 flex gap-3 text-sm">
                                <button onClick={() => startEdit(note)} className="underline">
                                    Edit
                                </button>
                                <button
                                    onClick={() => remove(note)}
                                    className="text-red-600 underline"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
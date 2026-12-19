import { useState } from 'react'
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react'
import { Smile } from 'lucide-react'

export default function EmojiButton({ onSelect }: { onSelect: (emoji: string) => void }) {
    const [open, setOpen] = useState(false)

    return (
        <>
            <button type='button' onClick={() => setOpen(!open)} className='flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer text-gray-500'>
                <Smile size={18} />
            </button>

            {open && (
                <>
                    {/* دوسة بره بتقفل */}
                    <div className='fixed inset-0 z-40' onClick={() => setOpen(false)} />
                    <div className='fixed bottom-4 left-1/2 z-50 -translate-x-1/2'>
                        <EmojiPicker onEmojiClick={(data: EmojiClickData) => onSelect(data.emoji)} />
                    </div>
                </>
            )}
        </>
    )
}
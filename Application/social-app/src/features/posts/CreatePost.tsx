import React, { useState } from 'react'
import { addPost } from './create-post.api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import EmojiButton from '../../components/ui/EmojiButton'

export default function CreatePost() {


    const [body, setBody] = useState<string>('')
    const [image, setImage] = useState<File|null>(null)
    const [imgPreviwe, setImgpreview] = useState('')
    const query=useQueryClient()
    const {mutate,isPending}=useMutation({mutationFn:addPost,
        onSuccess:()=>{
            toast.success('post created succsessfully')
            Cancel()
            //call feed api
            query.invalidateQueries({queryKey:["feed"]})
            query.invalidateQueries({queryKey:["myposts"]})

        },
        onError:(err:any)=>{
            toast.error(err?.response?.data?.message||'something wrong')

        }
    })



    function getBody(e: React.ChangeEvent<HTMLInputElement>) {
        setBody(e.target.value)

    }
    function getImage(e: React.ChangeEvent<HTMLInputElement>) {
        const imgFile = e.target.files?.[0];
        if (!imgFile) return;
        setImage(imgFile)
        const imgSrc = URL.createObjectURL(imgFile)
        setImgpreview(imgSrc)
        e.target.value=''

    }
    function closedImg(){
        setImgpreview('')
        setImage(null)
    }
    function Cancel(){
        closedImg(),
        setBody('')

    }
        function addPostFun() {
        if (isPending) return                       
        if (!body.trim() && !image) return         

        const formdata = new FormData()
        if (body.trim()) formdata.append('body', body.trim())
        if (image) formdata.append('image', image)  
        mutate(formdata)
    }
    return (
        <div><>{ /* component */}
            <div className="heading text-center font-bold text-2xl m-5 text-gray-800">New Post</div>
            <div className="editor mx-auto rounded-lg flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
                <input onChange={getBody} className="title bg-gray-100 border border-gray-300 p-2 mb-4 outline-none" spellCheck={false} placeholder="Title" type="text" value={body} />
                {imgPreviwe && <div className='relative'>
                    <img className='w-full max-h-80 object-cover ' src={imgPreviwe} />
                    <div onClick={closedImg} className='absolute top-5 left-5'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 6L6 18" />
                        <path d="M6 6L18 18" />
                    </svg>
                    </div>

                </div>}




                { /* icons */}
                <div className="icons flex text-gray-500 m-2">
                    <input onChange={getImage} type="file" className='hidden' id='file' />
                    <label htmlFor="file">
                        <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                    </label>
                    <EmojiButton onSelect={(emoji) => setBody(prev => prev + emoji)} />


                </div>
                { /* buttons */}
                <div className="buttons flex">
                    <div onClick={Cancel} className="btn border border-gray-300 p-1 px-4 font-semibold cursor-pointer text-gray-500 ml-auto">Cancel</div>
                    <div onClick={addPostFun} className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500"> {isPending?'Posting..':'Post'} </div>
                </div>
            </div></>
        </div>
    )
}

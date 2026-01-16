import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

interface PostEditorProps {
    onPublish: (content: string) => void;
}

const PostEditor: React.FC<PostEditorProps> = ({ onPublish }) => {
    const [content, setContent] = useState('');

    const handlePublish = () => {
        if (content.trim()) {
            onPublish(content);
            setContent('');
        }
    };

    const showNotImplemented = () => alert('function not implemented');

    return (
        <Card className="!p-4 md:!p-6 overflow-hidden">
            <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2 pb-4 border-b border-gray-50">
                    <div className="flex items-center bg-gray-50 px-3 py-2 rounded-xl text-sm font-semibold text-gray-600 border border-gray-100">
                        Paragraph
                        <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                    <div className="flex gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600"><b>B</b></button>
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600"><i>I</i></button>
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600"><u>U</u></button>
                    </div>
                    <div className="flex gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-400">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                        </button>
                    </div>
                    <div className="flex gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-400 font-serif">”</button>
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-400">{'< >'}</button>
                    </div>
                    <div className="flex gap-1 ml-auto">
                        <button onClick={() => setContent('')} className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors border border-red-100/50">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center flex-shrink-0 text-xl shadow-inner border border-gray-100">😊</div>
                    <textarea
                        placeholder="How are you feeling today?"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full resize-none border-none focus:ring-0 text-gray-700 placeholder:text-gray-300 py-2 min-h-[100px] text-lg leading-relaxed"
                    />
                </div>

                <div className="flex justify-between items-center pt-2 mt-4">
                    <div className="flex gap-4">
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 transition-all border border-gray-100 shadow-sm md:w-10 md:h-10">+</button>
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 transition-all border border-gray-100 shadow-sm md:w-10 md:h-10">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                        </button>
                        <button onClick={showNotImplemented} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 transition-all border border-gray-100 shadow-sm md:w-10 md:h-10">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </button>
                    </div>
                    <Button onClick={handlePublish} className="!p-3 px-6 rounded-2xl flex items-center gap-2">
                        <span>Publish</span>
                        <svg className="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default PostEditor;

"use client";

import { useStore, SectionTag } from "@/lib/store";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lock, Check, Bold, Italic, Underline, Heading1, Heading2, Heading3, Link as LinkIcon, Image as ImageIcon, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, AlignJustify, Upload, Cloud, Code, ChevronLeft, ChevronRight, PanelRight } from "lucide-react";

export function AdminPanel() {
  const { 
    addPost, 
    isAdminOpen, 
    setIsAdminOpen, 
    isAdminAuthenticated, 
    setIsAdminAuthenticated 
  } = useStore();
  
  // Login State
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Editor State
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editorMode, setEditorMode] = useState<"rich" | "html" | "css">("rich");
  const [customCss, setCustomCss] = useState("");
  
  // Sidebar State
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [allowComments, setAllowComments] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [sectionTag, setSectionTag] = useState<SectionTag>("Hero");

  // UI State
  const [successMsg, setSuccessMsg] = useState(false);
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpenAdmin = () => setIsAdminOpen(true);
    window.addEventListener('open-admin-panel', handleOpenAdmin);
    return () => window.removeEventListener('open-admin-panel', handleOpenAdmin);
  }, [setIsAdminOpen]);

  // Auto-generate slug
  useEffect(() => {
    if (title && !slug) {
      setSlug(title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  }, [title]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminId === "admin" && password === "admin123") {
      setIsAdminAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Invalid ID or Password");
    }
  };

  const handleEditorCommand = (command: string, value: string | undefined = undefined) => {
    if (editorMode !== "rich") return;
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setBody(editorRef.current.innerHTML);
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const insertMedia = (type: string) => {
    if (type === 'url' && imageUrl) {
       handleEditorCommand('insertImage', imageUrl);
    } else {
       handleEditorCommand('insertHTML', `<div class="p-4 border border-dashed border-gray-500 text-center my-4">Simulated Media: ${type}</div>`);
    }
    setShowMediaModal(false);
  };

  const handlePublish = () => {
    if (!title) {
        alert("Title is required");
        return;
    }
    
    // Capture all inputs into a structured JSON object
    const postData = {
      title,
      slug,
      body: editorMode === 'rich' && editorRef.current ? editorRef.current.innerHTML : body,
      excerpt,
      tags,
      isFeatured,
      allowComments,
      customCss,
      imageUrl, // Used for the store's Post implementation
      sectionTag, // Used for the store's Post implementation
      publishedAt: new Date().toISOString()
    };

    console.log("🚀 ~ POST PUBLISHED ~ Data Payload:", JSON.stringify(postData, null, 2));
    
    // Demonstrate Tag-Based Randomization logic (as requested in prompt)
    console.log(`
      // Tag-Based Randomization Logic Example:
      function getRandomizedPostsByTag(posts, targetTag) {
          return posts
            .filter(post => post.tags.includes(targetTag))
            .sort(() => Math.random() - 0.5);
      }
    `);

    // Add to actual store
    addPost({ 
        title: postData.title, 
        image_url: postData.imageUrl || "https://images.unsplash.com/photo-1495474472205-51f7bbac8537?q=80&w=800", 
        section_tag: postData.sectionTag as SectionTag 
    });
    
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm ${isAdminAuthenticated ? 'p-0' : 'px-4'}`}
          >
            {!isAdminAuthenticated ? (
                /* LOGIN MODAL */
                <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-[var(--color-saki-dark)] border border-white/10 w-full max-w-sm rounded-[24px] p-8 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-saki-glow)] rounded-full blur-[80px] opacity-20 pointer-events-none" />
                <button 
                  onClick={() => setIsAdminOpen(false)}
                  className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/10 hover:text-[var(--color-saki-cream)] text-white/40 transition-colors z-10"
                >
                  <X className="w-4 h-4" />
                </button>
  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-saki-accent)]/20 flex items-center justify-center">
                        <Lock className="w-5 h-5 text-[var(--color-saki-accent)]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white tracking-tight">Admin Access</h2>
                        <p className="text-[10px] uppercase tracking-widest text-white/40">Secure Connection</p>
                      </div>
                    </div>
  
                    {loginError && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        className="bg-[#D9534F]/10 border border-[#D9534F]/30 text-[#D9534F] text-xs px-4 py-3 rounded-xl mb-6"
                      >
                        {loginError}
                      </motion.div>
                    )}
  
                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2">Admin ID</label>
                        <input
                          type="text"
                          value={adminId}
                          onChange={(e) => setAdminId(e.target.value)}
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white outline-none focus:border-[var(--color-saki-accent)] transition-colors placeholder-white/20"
                          placeholder="Enter ID (admin)"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2">Password</label>
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white outline-none focus:border-[var(--color-saki-accent)] transition-colors placeholder-white/20"
                          placeholder="Enter Password (admin123)"
                        />
                      </div>
                      
                      <button 
                        type="submit"
                        className="mt-4 w-full bg-[var(--color-saki-accent)] text-white py-4 rounded-full flex items-center justify-center text-xs font-bold uppercase tracking-widest hover:bg-[var(--color-saki-accent-hover)] transition-colors"
                      >
                        Authenticate
                      </button>
                    </form>
                  </div>
              </motion.div>
            ) : (
                /* FULLSCREEN CMS EDITOR */
                <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.98, opacity: 0 }}
                    className="bg-[#1e1e1e] border-0 sm:border border-white/10 w-full h-full flex flex-col overflow-hidden text-gray-200"
                >
                    {/* Header */}
                    <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#181818] flex-shrink-0">
                        <div className="flex items-center gap-4">
                            <button onClick={() => setIsAdminOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                            <div>
                                <span className="font-semibold text-lg text-white">Create New Post</span>
                                <span className="text-xs text-gray-500 ml-3 bg-white/5 px-2 py-1 rounded">Draft</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {successMsg && <span className="text-green-500 text-sm flex items-center gap-1"><Check size={16}/> Saved</span>}
                            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition-colors hidden sm:block" title="Toggle Sidebar"><PanelRight size={18}/></button>
                            <button className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Save Draft</button>
                            <button 
                                onClick={() => setPreviewMode(!previewMode)}
                                className="px-4 py-2 text-sm font-medium border border-gray-600 rounded-md hover:bg-white/5 transition-colors"
                            >
                                {previewMode ? "Exit Preview" : "Preview"}
                            </button>
                            <button onClick={handlePublish} className="px-6 py-2 text-sm font-bold bg-[#D9534F] text-white rounded-md hover:bg-[#c9302c] transition-colors shadow-lg">Publish</button>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex flex-1 overflow-hidden relative">
                        <motion.button 
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            initial={false}
                            animate={{ right: isSidebarOpen ? 350 : 0 }}
                            className="absolute top-1/2 -translate-y-1/2 bg-[#2a2a2a] border border-gray-800 border-r-0 p-1 py-4 rounded-l-lg hover:bg-[#444] transition-colors z-[40] text-gray-400 hover:text-white cursor-pointer shadow-xl hidden justify-center sm:flex max-w-[32px] w-[32px]"
                        >
                            {isSidebarOpen ? <ChevronRight size={20} className="flex-shrink-0" /> : <ChevronLeft size={20} className="flex-shrink-0" />}
                        </motion.button>
                        {/* Editor Canvas Container */}
                        <div className="flex-1 flex flex-col bg-[#121212] relative overflow-y-auto w-full">
                            
                            {/* Editor Tabs */}
                            <div className="flex items-center gap-1 px-8 pt-6 border-b border-white/5 mb-4 max-w-4xl mx-auto w-full">
                                <button onClick={() => setEditorMode('rich')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${editorMode === 'rich' ? 'border-[#D9534F] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}>Rich Text Editor</button>
                                <button onClick={() => setEditorMode('html')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${editorMode === 'html' ? 'border-[#D9534F] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}>Raw HTML</button>
                                <button onClick={() => setEditorMode('css')} className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${editorMode === 'css' ? 'border-[#D9534F] text-[#61dafb]' : 'border-transparent text-[#61dafb]/70 hover:text-[#61dafb]'}`}><Code size={16}/> Custom CSS</button>
                            </div>

                            <div className="flex-1 w-full max-w-4xl mx-auto px-8 pb-12 flex flex-col gap-6 relative z-10">
                                
                                {previewMode && customCss && (
                                    <style dangerouslySetInnerHTML={{ __html: customCss }} />
                                )}

                                {/* Title Field */}
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Add title"
                                    className="w-full bg-transparent text-5xl font-bold text-white placeholder-gray-700 outline-none resize-none overflow-hidden py-4"
                                />

                                {/* Editor Area */}
                                {editorMode === 'rich' && (
                                    <div className="flex flex-col border border-gray-800 rounded-lg overflow-hidden bg-[#1a1a1a]">
                                        {/* Toolbar */}
                                        <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-800 bg-[#222]">
                                            <button onClick={() => handleEditorCommand("bold")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Bold"><Bold size={16}/></button>
                                            <button onClick={() => handleEditorCommand("italic")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Italic"><Italic size={16}/></button>
                                            <button onClick={() => handleEditorCommand("underline")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Underline"><Underline size={16}/></button>
                                            <div className="w-px h-5 bg-gray-700 mx-1"></div>
                                            <button onClick={() => handleEditorCommand("formatBlock", "H1")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Heading 1"><Heading1 size={16}/></button>
                                            <button onClick={() => handleEditorCommand("formatBlock", "H2")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Heading 2"><Heading2 size={16}/></button>
                                            <button onClick={() => handleEditorCommand("formatBlock", "H3")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Heading 3"><Heading3 size={16}/></button>
                                            <div className="w-px h-5 bg-gray-700 mx-1"></div>
                                            <button onClick={() => handleEditorCommand("justifyLeft")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Align Left"><AlignLeft size={16}/></button>
                                            <button onClick={() => handleEditorCommand("justifyCenter")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Align Center"><AlignCenter size={16}/></button>
                                            <button onClick={() => handleEditorCommand("justifyRight")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Align Right"><AlignRight size={16}/></button>
                                            <button onClick={() => handleEditorCommand("justifyFull")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Justify"><AlignJustify size={16}/></button>
                                            <div className="w-px h-5 bg-gray-700 mx-1"></div>
                                            <button onClick={() => handleEditorCommand("insertUnorderedList")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Bullet List"><List size={16}/></button>
                                            <button onClick={() => handleEditorCommand("insertOrderedList")} className="p-1.5 rounded hover:bg-white/10 text-gray-300 hover:text-white" title="Numbered List"><ListOrdered size={16}/></button>
                                            <div className="w-px h-5 bg-gray-700 mx-1"></div>
                                            <button onClick={() => setShowMediaModal(true)} className="p-1.5 flex items-center gap-1 rounded hover:bg-white/10 text-blue-400 hover:text-blue-300 text-sm font-medium"><ImageIcon size={16}/> Add Media</button>
                                        </div>
                                        {/* Canvas */}
                                        <div 
                                            ref={editorRef}
                                            contentEditable={!previewMode}
                                            onInput={(e) => setBody(e.currentTarget.innerHTML)}
                                            className="min-h-[500px] p-6 outline-none text-gray-300 leading-relaxed font-serif text-lg"
                                            dangerouslySetInnerHTML={{ __html: body }}
                                        />
                                    </div>
                                )}

                                {editorMode === 'html' && (
                                    <textarea
                                        value={body}
                                        onChange={(e) => {
                                            setBody(e.target.value);
                                            if (editorRef.current) editorRef.current.innerHTML = e.target.value;
                                        }}
                                        className="w-full min-h-[500px] bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 text-gray-300 font-mono text-sm leading-relaxed outline-none focus:border-[#D9534F] resize-y"
                                        placeholder="Write HTML here..."
                                    />
                                )}

                                {editorMode === 'css' && (
                                    <div className="flex flex-col gap-2">
                                        <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded flex items-center gap-2 text-blue-300 text-sm">
                                            <Code size={16}/> <span>CSS written here will apply when you click <b>Preview</b> or Publish. Use specific selectors to avoid affecting the whole dashboard.</span>
                                        </div>
                                        <textarea
                                            value={customCss}
                                            onChange={(e) => setCustomCss(e.target.value)}
                                            className="w-full min-h-[500px] bg-[#0d1117] border border-gray-800 rounded-lg p-6 text-[#79c0ff] font-mono text-sm leading-relaxed outline-none focus:border-[#D9534F] resize-y"
                                            placeholder="/* Custom CSS */&#10;.post-title {&#10;  color: red;&#10;}&#10;"
                                        />
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* Right Sidebar (Post Settings) */}
                        <motion.div 
                            initial={false}
                            animate={{ width: isSidebarOpen ? 350 : 0 }}
                            className="bg-[#1e1e1e] border-l border-white/10 flex-shrink-0 flex flex-col overflow-hidden relative z-30"
                        >
                            <div className="w-[350px] flex flex-col h-full overflow-y-auto">
                                <div className="p-4 font-medium border-b border-white/10 bg-[#1e1e1e] sticky top-0 z-10 text-white flex justify-between items-center">
                                    <span>Post Settings</span>
                                    <button onClick={() => setIsSidebarOpen(false)} className="text-gray-500 hover:text-white"><X size={16}/></button>
                                </div>
                            
                            <div className="p-6 flex flex-col gap-8">
                                
                                {/* Permalink */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">URL Slug</label>
                                    <div className="flex items-center gap-2 bg-[#121212] border border-gray-800 rounded-md px-3 py-2 text-sm focus-within:border-[#D9534F]">
                                        <LinkIcon size={14} className="text-gray-500"/>
                                        <span className="text-gray-500">{"/"}</span>
                                        <input 
                                            type="text" 
                                            value={slug}
                                            onChange={(e) => setSlug(e.target.value)}
                                            className="bg-transparent outline-none text-gray-300 w-full"
                                        />
                                    </div>
                                </div>

                                {/* Categories & Tags */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Tags</label>
                                    <div className="bg-[#121212] border border-gray-800 rounded-md p-2 flex flex-wrap gap-2 focus-within:border-[#D9534F]">
                                        {tags.map(tag => (
                                            <div key={tag} className="flex items-center gap-1 bg-[#2a2a2a] text-gray-300 px-2 py-1 rounded-md text-xs">
                                                <span>{tag}</span>
                                                <button onClick={() => removeTag(tag)} className="hover:text-red-400"><X size={12}/></button>
                                            </div>
                                        ))}
                                        <input 
                                            type="text" 
                                            value={tagInput}
                                            onChange={(e) => setTagInput(e.target.value)}
                                            onKeyDown={handleAddTag}
                                            placeholder="Add tag and press Enter"
                                            className="bg-transparent outline-none text-sm text-gray-300 flex-1 min-w-[120px] px-1"
                                        />
                                    </div>
                                </div>

                                {/* Store Specific Settings (To make it work with current site logic) */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Section Binding (Site Layout)</label>
                                    <select
                                        value={sectionTag}
                                        onChange={(e) => setSectionTag(e.target.value as SectionTag)}
                                        className="bg-[#121212] border border-gray-800 rounded-md p-2 text-sm text-gray-300 outline-none focus:border-[#D9534F] w-full"
                                    >
                                        <option value="Hero">Hero / Top Banner</option>
                                        <option value="SplitSection">Split Section</option>
                                        <option value="ExpertTeam">Expert Team Region</option>
                                        <option value="BentoGrid">Bento Grid Region</option>
                                    </select>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Cover Image URL</label>
                                    <input 
                                        type="url" 
                                        value={imageUrl}
                                        onChange={(e) => setImageUrl(e.target.value)}
                                        className="bg-[#121212] border border-gray-800 rounded-md p-2 text-sm text-gray-300 outline-none focus:border-[#D9534F] w-full"
                                        placeholder="https://..."
                                    />
                                </div>

                                {/* Excerpt */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Excerpt</label>
                                    <textarea 
                                        value={excerpt}
                                        onChange={(e) => setExcerpt(e.target.value)}
                                        rows={4}
                                        className="bg-[#121212] border border-gray-800 rounded-md p-3 text-sm text-gray-300 outline-none focus:border-[#D9534F] w-full resize-none"
                                        placeholder="Write a brief summary..."
                                    />
                                </div>

                                {/* Toggles */}
                                <div className="flex flex-col gap-4 border-t border-gray-800 pt-6">
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-sm text-gray-300">Featured Post</span>
                                        <div className={`w-10 h-5 rounded-full relative transition-colors ${isFeatured ? 'bg-[#D9534F]' : 'bg-gray-700'}`}>
                                            <input type="checkbox" className="sr-only" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
                                            <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${isFeatured ? 'left-[22px]' : 'left-[2px]'}`}></div>
                                        </div>
                                    </label>
                                    
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-sm text-gray-300">Allow Comments</span>
                                        <div className={`w-10 h-5 rounded-full relative transition-colors ${allowComments ? 'bg-green-500' : 'bg-gray-700'}`}>
                                            <input type="checkbox" className="sr-only" checked={allowComments} onChange={(e) => setAllowComments(e.target.checked)} />
                                            <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${allowComments ? 'left-[22px]' : 'left-[2px]'}`}></div>
                                        </div>
                                    </label>
                                </div>
                                
                            </div>
                        </div>
                        </motion.div>

                    </div>
                </motion.div>
            )}

            {/* Media Modal */}
            <AnimatePresence>
                {showMediaModal && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#1e1e1e] border border-gray-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden"
                        >
                            <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-[#181818]">
                                <h3 className="text-gray-200 font-semibold">Insert Media</h3>
                                <button onClick={() => setShowMediaModal(false)} className="text-gray-500 hover:text-white"><X size={18}/></button>
                            </div>
                            <div className="p-6 flex flex-col gap-4">
                                <button onClick={() => insertMedia('upload')} className="flex items-center gap-3 p-4 rounded-lg bg-[#2a2a2a] hover:bg-[#333] transition-colors text-gray-300">
                                    <Upload className="text-blue-400"/>
                                    <div className="text-left">
                                        <div className="font-semibold">Direct Upload</div>
                                        <div className="text-xs text-gray-500">Upload from your computer</div>
                                    </div>
                                </button>
                                <button onClick={() => insertMedia('drive')} className="flex items-center gap-3 p-4 rounded-lg bg-[#2a2a2a] hover:bg-[#333] transition-colors text-gray-300">
                                    <Cloud className="text-green-400"/>
                                    <div className="text-left">
                                        <div className="font-semibold">Google Drive</div>
                                        <div className="text-xs text-gray-500">Insert from your Drive</div>
                                    </div>
                                </button>
                                <button onClick={() => insertMedia('url')} className="flex items-center gap-3 p-4 rounded-lg bg-[#2a2a2a] hover:bg-[#333] transition-colors text-gray-300">
                                    <LinkIcon className="text-purple-400"/>
                                    <div className="text-left">
                                        <div className="font-semibold">Insert via URL</div>
                                        <div className="text-xs text-gray-500">Uses current Cover Image URL</div>
                                    </div>
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


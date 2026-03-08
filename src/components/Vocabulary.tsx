import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Search, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Vocabulary() {
  const { vocabulary, addVocabulary, deleteVocabulary, t } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newWord, setNewWord] = useState({ word: '', definition: '', example: '', source: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.word || !newWord.definition) return;
    
    addVocabulary(newWord);
    setNewWord({ word: '', definition: '', example: '', source: '' });
    setIsAdding(false);
  };

  const filteredVocab = vocabulary.filter(v => 
    v.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">{t.vocab.title}</h1>
          <p className="text-stone-500">{t.vocab.subtitle.replace('{count}', vocabulary.length.toString())}</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">{t.vocab.addWord}</span>
        </button>
      </header>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
        <input 
          type="text"
          placeholder={t.vocab.searchPlaceholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
        />
      </div>

      {/* Add Modal/Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-indigo-100"
          >
            <h3 className="font-semibold text-lg mb-4">{t.vocab.modal.title}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t.vocab.modal.word}</label>
                <input 
                  autoFocus
                  className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                  value={newWord.word}
                  onChange={e => setNewWord({...newWord, word: e.target.value})}
                  placeholder={t.vocab.modal.wordPlaceholder}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t.vocab.modal.definition}</label>
                <input 
                  className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                  value={newWord.definition}
                  onChange={e => setNewWord({...newWord, definition: e.target.value})}
                  placeholder={t.vocab.modal.defPlaceholder}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t.vocab.modal.example}</label>
                <textarea 
                  className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                  value={newWord.example}
                  onChange={e => setNewWord({...newWord, example: e.target.value})}
                  placeholder={t.vocab.modal.exPlaceholder}
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t.vocab.modal.source}</label>
                <input 
                  className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                  value={newWord.source}
                  onChange={e => setNewWord({...newWord, source: e.target.value})}
                  placeholder={t.vocab.modal.sourcePlaceholder}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg"
                >
                  {t.vocab.modal.cancel}
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  {t.vocab.modal.save}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      <div className="grid gap-4">
        {filteredVocab.length === 0 ? (
          <div className="text-center py-12 text-stone-400">
            <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
            <p>{t.vocab.noWords}</p>
          </div>
        ) : (
          filteredVocab.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 group relative"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-stone-900">{item.word}</h3>
                  <p className="text-stone-600 mt-1">{item.definition}</p>
                </div>
                <button 
                  onClick={() => deleteVocabulary(item.id)}
                  className="text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-2"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              {item.example && (
                <div className="mt-3 p-3 bg-stone-50 rounded-lg text-sm text-stone-600 italic border-l-2 border-indigo-200">
                  "{item.example}"
                </div>
              )}
              <div className="mt-3 flex gap-2 text-xs text-stone-400">
                {item.source && <span className="bg-stone-100 px-2 py-1 rounded">{item.source}</span>}
                <span className="py-1">{t.vocab.added.replace('{date}', new Date(item.dateAdded).toLocaleDateString())}</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

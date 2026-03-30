'use client';

import { useState } from 'react';

const FORMAT_OPTIONS = [
  { value: 'interview', label: 'Interview / Conversation' },
  { value: 'solo', label: 'Solo / Monologue' },
  { value: 'co-hosted', label: 'Co-hosted Discussion' },
  { value: 'panel', label: 'Panel Discussion' },
  { value: 'storytelling', label: 'Storytelling / Narrative' },
  { value: 'educational', label: 'Educational / How-To' },
];

const LENGTH_OPTIONS = [
  { value: 'short', label: 'Short (< 20 min)' },
  { value: 'medium', label: 'Medium (20-45 min)' },
  { value: 'long', label: 'Long (45-90 min)' },
];

export default function PodcastScriptPage() {
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState('interview');
  const [length, setLength] = useState('medium');
  const [guestName, setGuestName] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic.trim()) { setError('Please enter a podcast topic or title.'); return; }
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/podcast-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, format, length, guestName, targetAudience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-rose-400 mb-2">Podcast Script Generator</h1>
          <p className="text-gray-400">Generate full podcast episode scripts, outlines, and talking points.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-rose-300">Episode Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Episode Topic / Title *</label>
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="e.g., The Future of AI in Healthcare, Building a $10M Solo Business"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/70 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Format *</label>
                <div className="space-y-1">
                  {FORMAT_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setFormat(opt.value)}
                      className={`w-full text-sm px-3 py-2 rounded-lg border transition text-left ${
                        format === opt.value
                          ? 'border-rose-500 bg-rose-500/15 text-rose-300'
                          : 'border-gray-600/50 bg-gray-800/40 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Length *</label>
                <div className="space-y-1">
                  {LENGTH_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setLength(opt.value)}
                      className={`w-full text-sm px-3 py-2 rounded-lg border transition text-left ${
                        length === opt.value
                          ? 'border-rose-500 bg-rose-500/15 text-rose-300'
                          : 'border-gray-600/50 bg-gray-800/40 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Guest Name (if applicable)</label>
              <input
                type="text"
                value={guestName}
                onChange={e => setGuestName(e.target.value)}
                placeholder="e.g., Dr. Sarah Chen, Mark Zuckerberg"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/70 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Audience</label>
              <input
                type="text"
                value={targetAudience}
                onChange={e => setTargetAudience(e.target.value)}
                placeholder="e.g., Tech founders, fitness enthusiasts, marketing professionals"
                className="w-full bg-gray-800/70 border border-gray-600/50 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/70 transition"
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 disabled:bg-rose-800 disabled:text-rose-300 rounded-xl font-semibold transition"
            >
              {loading ? 'Generating...' : 'Generate Podcast Script'}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-rose-300 mb-4">Generated Script</h2>
            {output ? (
              <div className="prose prose-invert prose-rose max-w-none text-gray-300">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
                {loading ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-rose-500/30 border-t-rose-500 rounded-full animate-spin" />
                    <span>Generating your podcast script...</span>
                  </div>
                ) : 'Your script will appear here.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

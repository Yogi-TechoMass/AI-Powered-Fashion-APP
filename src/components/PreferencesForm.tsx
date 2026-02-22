import React from 'react';

export interface PreferencesState {
  occasion: string;
  style: string;
  season: string;
  notes: string;
}

interface PreferencesFormProps {
  preferences: PreferencesState;
  onChange: (prefs: PreferencesState) => void;
}

const OCCASIONS = ['Casual', 'Work/Office', 'Date Night', 'Party/Night Out', 'Formal/Event', 'Workout/Athleisure', 'Travel'];
const STYLES = ['Minimalist', 'Streetwear', 'Vintage/Retro', 'Bohemian', 'Preppy', 'Edgy', 'Classic', 'Trendy'];
const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter', 'Transitional'];

export function PreferencesForm({ preferences, onChange }: PreferencesFormProps) {
  const handleChange = (field: keyof PreferencesState, value: string) => {
    onChange({ ...preferences, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
            Occasion
          </label>
          <select
            value={preferences.occasion}
            onChange={(e) => handleChange('occasion', e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow appearance-none"
          >
            <option value="">Select occasion...</option>
            {OCCASIONS.map((occ) => (
              <option key={occ} value={occ}>{occ}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
            Personal Style
          </label>
          <select
            value={preferences.style}
            onChange={(e) => handleChange('style', e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow appearance-none"
          >
            <option value="">Select style...</option>
            {STYLES.map((style) => (
              <option key={style} value={style}>{style}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
            Season / Weather
          </label>
          <div className="flex flex-wrap gap-2">
            {SEASONS.map((season) => (
              <button
                key={season}
                type="button"
                onClick={() => handleChange('season', season)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  preferences.season === season
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {season}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
            Additional Notes
          </label>
          <textarea
            value={preferences.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="E.g., I prefer neutral colors, no high heels, need something comfortable..."
            className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow resize-none h-24"
          />
        </div>
      </div>
    </div>
  );
}

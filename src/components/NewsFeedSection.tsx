import React from 'react';
import { NewsItem } from '../types';
import { Newspaper, Clock, ExternalLink } from 'lucide-react';

interface NewsFeedSectionProps {
  news: NewsItem[];
  onSelectSymbol?: (symbol: string) => void;
}

export const NewsFeedSection: React.FC<NewsFeedSectionProps> = ({
  news,
  onSelectSymbol,
}) => {
  return (
    <section className="mb-12 select-none">
      <div className="flex items-center gap-2 mb-4">
        <Newspaper className="w-5 h-5 text-blue-600" />
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Latest market news
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {news.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl border border-gray-200 bg-white shadow-2xs hover:shadow-sm hover:border-gray-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                  {item.source}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {item.timeAgo}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 hover:text-blue-600 cursor-pointer">
                {item.title}
              </h3>
            </div>

            <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 flex-wrap">
                {item.relatedSymbols.map((sym) => (
                  <button
                    key={sym}
                    onClick={() => onSelectSymbol && onSelectSymbol(sym)}
                    className="text-[11px] font-bold text-gray-600 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 px-2 py-0.5 rounded transition-colors cursor-pointer"
                  >
                    ${sym}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-gray-400 capitalize">{item.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

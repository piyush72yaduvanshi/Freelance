import React, { useState } from 'react';
import type { StudyResource } from '../../types';
import { Download, FileText, CheckCircle2, Clock } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface MaterialCardProps {
  resource: StudyResource;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({ resource }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const { showToast } = useToast();

  const handleDownload = () => {
    if (downloading) return;

    setDownloading(true);
    setDownloadProgress(20);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloaded(true);
          showToast(
            'Download Complete!',
            `"${resource.title}" (${resource.fileSize}) downloaded successfully.`,
            'download'
          );
          return 100;
        }
        return prev + 30;
      });
    }, 150);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between group">
      
      {/* Top Header */}
      <div className="p-5 sm:p-6 pb-4">
        
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-extrabold uppercase tracking-wider bg-blue-50 text-brand-primary border border-blue-200">
            {resource.category}
          </span>
          <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {resource.lastUpdated}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-900 group-hover:text-brand-primary transition-colors leading-snug">
          {resource.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {resource.description}
        </p>

        {/* Metadata stats */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-semibold text-slate-900">
            <FileText className="w-4 h-4 text-brand-primary" />
            <span>{resource.format} • {resource.fileSize}</span>
          </div>
          {resource.totalPages && (
            <span className="text-slate-500 font-medium">{resource.totalPages} Pages</span>
          )}
          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-bold">
            {resource.downloadCount.toLocaleString('en-IN')}+ DLs
          </span>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1">
          {resource.tags.map((t, idx) => (
            <span key={idx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
              #{t}
            </span>
          ))}
        </div>

      </div>

      {/* Download Progress Bar & Button */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col gap-2">
        {downloading && (
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-brand-primary h-1.5 transition-all duration-150 rounded-full"
              style={{ width: `${downloadProgress}%` }}
            />
          </div>
        )}

        <button
          onClick={handleDownload}
          disabled={downloading}
          className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm ${
            downloaded
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
              : 'bg-brand-primary hover:bg-blue-700 text-white shadow-brand-primary/20'
          }`}
        >
          {downloading ? (
            <span>Downloading PDF ({downloadProgress}%)...</span>
          ) : downloaded ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Downloaded! Click to Re-download</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Free PDF Download ({resource.fileSize})</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};

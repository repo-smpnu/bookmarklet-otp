import { PLATFORMS } from '../utils/bookmarklet';

/**
 * OTP Platform Selector component
 * Radio button group for selecting target platform (DAPODIK, SDM, InfoGTK, SIASN)
 */
export default function OTPPlatformSelector({ selected, onChange }) {
  const platformEntries = Object.entries(PLATFORMS);

  return (
    <div className="space-y-3">
      <h4 className="text-base font-medium text-primary-300">
        Pilih Penggunaan OTP
      </h4>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {platformEntries.map(([key, platform]) => (
          <label
            key={key}
            className={`
              relative flex items-center justify-center
              p-4 rounded-xl cursor-pointer
              border-2 transition-all duration-200
              ${selected === key
                ? 'border-primary-500 bg-primary-900/30 shadow-lg shadow-primary-900/20'
                : 'border-surface-600 bg-surface-800/50 hover:border-surface-500 hover:bg-surface-800'
              }
            `}
          >
            <input
              type="radio"
              name="platform"
              value={key}
              checked={selected === key}
              onChange={(e) => onChange(e.target.value)}
              className="sr-only"
            />
            
            {/* Selection indicator */}
            <span
              className={`
                absolute top-2 right-2 w-3 h-3 rounded-full
                transition-all duration-200
                ${selected === key
                  ? 'bg-primary-400 shadow-sm shadow-primary-400/50'
                  : 'bg-surface-600'
                }
              `}
            />
            
            {/* Platform label */}
            <span
              className={`
                font-medium text-sm sm:text-base
                ${selected === key ? 'text-primary-200' : 'text-surface-300'}
              `}
            >
              {platform.label}
            </span>
          </label>
        ))}
      </div>
      
      {/* Selected platform info */}
      <p className="text-xs text-surface-500 text-center">
        Target: <code className="text-primary-400 bg-surface-800 px-1.5 py-0.5 rounded">
          {PLATFORMS[selected].type === 'multi' 
            ? PLATFORMS[selected].selector 
            : `#${PLATFORMS[selected].id}`}
        </code>
        {PLATFORMS[selected].type === 'multi' && (
          <span className="ml-2 text-yellow-400/70">(multi-field)</span>
        )}
      </p>
    </div>
  );
}

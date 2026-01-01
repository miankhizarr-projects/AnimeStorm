import * as React from 'react';
import type { Subtitle } from '../../types';
import { Spinner } from '../ui/Spinner';

declare global {
    interface Window {
        Hls: any;
    }
}

// START: Icon Components (Replaced with Remixicon)
const PlayIcon = () => <i className="ri-play-fill text-4xl sm:text-5xl"></i>;
const PauseIcon = () => <i className="ri-pause-fill text-4xl sm:text-5xl"></i>;
const RestartIcon = () => <i className="ri-restart-line text-4xl sm:text-5xl"></i>;
const PrevEpisodeIcon = () => <i className="ri-skip-back-fill text-2xl sm:text-3xl"></i>;
const NextEpisodeIcon = () => <i className="ri-skip-forward-fill text-2xl sm:text-3xl"></i>;
const VolumeHighIcon = () => <i className="ri-volume-up-line text-xl"></i>;
const VolumeOffIcon = () => <i className="ri-volume-mute-line text-xl"></i>;
const FullscreenEnterIcon = () => <i className="ri-fullscreen-line text-xl"></i>;
const FullscreenExitIcon = () => <i className="ri-fullscreen-exit-line text-xl"></i>;
const LightOnIcon = () => <i className="ri-sun-line text-base"></i>;
const Rewind10Icon = () => <i className="ri-replay-10-fill text-3xl sm:text-4xl"></i>;
const Forward10Icon = () => <i className="ri-forward-10-fill text-3xl sm:text-4xl"></i>;
const SettingsIcon = () => <i className="ri-settings-3-line text-xl"></i>;
const AutoPlayIcon = () => <i className="ri-play-circle-line text-base"></i>;
const AutoNextIcon = () => <i className="ri-skip-forward-line text-base"></i>;
const SeekRewindIcon = () => <i className="ri-rewind-start-fill text-4xl sm:text-5xl"></i>;
const SeekForwardIcon = () => <i className="ri-skip-forward-fill text-4xl sm:text-5xl"></i>;
const RotateIcon = () => <i className="ri-screen-rotation-line text-3xl sm:text-4xl"></i>;
const SkipIntroIcon = () => <i className="ri-skip-forward-line text-lg mr-1"></i>;
const CloseIcon = () => <i className="ri-close-line text-2xl"></i>;


interface VideoPlayerProps {
  src?: string;
  autoPlay: boolean;
  subtitles: Subtitle[];
  onEnded: () => void;
  onNextEpisode: () => void;
  onPrevEpisode: () => void;
  isNextDisabled: boolean;
  isPrevDisabled: boolean;
  isLightOff: boolean;
  onToggleLight: () => void;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  autoSwitchMessage?: string | null;
  intro?: { start: number; end: number } | null;
  outro?: { start: number; end: number } | null;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, autoPlay, subtitles, onEnded, onNextEpisode, onPrevEpisode, isNextDisabled, isPrevDisabled, isLightOff, onToggleLight, isLoading, error, onRetry, autoSwitchMessage, intro, outro }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const playerContainerRef = React.useRef<HTMLDivElement>(null);
  const progressContainerRef = React.useRef<HTMLDivElement>(null);
  const hlsInstanceRef = React.useRef<any>(null);
  const controlsTimeoutRef = React.useRef<number | null>(null);
  const lastTapTimeRef = React.useRef(0);
  const tapTimeoutRef = React.useRef<number | null>(null);
  const seekTimeoutRef = React.useRef<number | null>(null);

  // Player state
  const [isPlaying, setIsPlaying] = React.useState(autoPlay);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [buffered, setBuffered] = React.useState(0);
  const [volume, setVolume] = React.useState(1);
  const [isMuted, setIsMuted] = React.useState(false);
  const [areControlsVisible, setAreControlsVisible] = React.useState(true);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [isVolumeSliderOpen, setIsVolumeSliderOpen] = React.useState(false);
  const [seekInfo, setSeekInfo] = React.useState<{direction: 'forward' | 'rewind', visible: boolean} | null>(null);
  const [isErrorPopupVisible, setIsErrorPopupVisible] = React.useState(false);
  const [introSkipped, setIntroSkipped] = React.useState(false);
  const [outroSkipped, setOutroSkipped] = React.useState(false);


  // User preference state
  const [isAutoPlayOn, setIsAutoPlayOn] = React.useState(autoPlay);
  const [isAutoNextOn, setIsAutoNextOn] = React.useState(true);
  const [areCaptionsOn, setAreCaptionsOn] = React.useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const [playbackRate, setPlaybackRate] = React.useState(1);
  const [activeSettingsTab, setActiveSettingsTab] = React.useState<'quality' | 'speed' | 'captions'>('quality');
  const [availableQualities, setAvailableQualities] = React.useState<{ height: number; index: number }[]>([]);
  const [currentQualityIndex, setCurrentQualityIndex] = React.useState(-1); // -1 for Auto
  const [autoQualityHeight, setAutoQualityHeight] = React.useState<number | null>(null);
  
  const formatTime = (timeInSeconds: number) => {
    const date = new Date(0);
    date.setSeconds(timeInSeconds || 0);
    return date.toISOString().substr(14, 5);
  };

  const handleMouseMove = () => {
    setAreControlsVisible(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      if(isPlaying && !error && !isSettingsOpen) setAreControlsVisible(false);
    }, 3000);
  };

  const togglePlayPause = React.useCallback(() => {
    if (videoRef.current) {
        if(videoRef.current.paused) {
            videoRef.current.play().catch(err => console.error("Play failed:", err));
        } else {
            videoRef.current.pause();
        }
    }
  }, []);
  
  const skip = (duration: number) => { 
    if(videoRef.current) videoRef.current.currentTime += duration 
    
    setSeekInfo({ direction: duration > 0 ? 'forward' : 'rewind', visible: true });
    if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);
    seekTimeoutRef.current = window.setTimeout(() => {
        setSeekInfo(prev => prev ? {...prev, visible: false} : null);
    }, 400);
  };

  const handleVideoWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent actions if settings menu is open and the click is inside it
    if (isSettingsOpen && (e.target as HTMLElement).closest('.settings-menu-content')) {
      return;
    }
    // Close settings if it's open and user clicks outside
    if (isSettingsOpen) {
      setIsSettingsOpen(false);
      return;
    }

    if (!(e.target as HTMLElement).closest('.group\\/volume')) {
        setIsVolumeSliderOpen(false);
    }
    if ((e.target as HTMLElement).closest('button, input[type="range"], .group\\/volume, .group\\/progress')) {
        return;
    }
    const now = new Date().getTime();
    if (now - lastTapTimeRef.current < 300) { // Double tap
        if (tapTimeoutRef.current) {
            clearTimeout(tapTimeoutRef.current);
            tapTimeoutRef.current = null;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        const tapX = e.clientX - rect.left;
        if (tapX < rect.width * 0.4) {
            skip(-10);
        } else if (tapX > rect.width * 0.6) {
            skip(10);
        } else {
            toggleFullscreen(); // Double tap in center toggles fullscreen
        }
        lastTapTimeRef.current = 0;
    } else { // Single tap
        lastTapTimeRef.current = now;
        tapTimeoutRef.current = window.setTimeout(() => {
            if (!error) setAreControlsVisible(prev => !prev);
        }, 300);
    }
};
  
  const handleVolumeIconClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVolumeSliderOpen(prev => !prev);
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newVolume = parseFloat(e.target.value);
      if(videoRef.current) {
        videoRef.current.volume = newVolume;
        videoRef.current.muted = newVolume === 0;
      }
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
  };

  const toggleFullscreen = () => {
      if (!document.fullscreenElement) {
          playerContainerRef.current?.requestFullscreen().catch(err => console.error(err));
      } else {
          document.exitFullscreen().catch(err => console.error(err));
      }
  };

  const handleRotate = async () => {
    try {
        if (playerContainerRef.current) {
            if (!document.fullscreenElement) {
                await playerContainerRef.current.requestFullscreen();
            }
            // Screen Orientation API is more reliable after entering fullscreen
            // FIX: Cast screen.orientation to 'any' to use the experimental 'lock' method, which is not in the default TS DOM types.
            if (typeof (window.screen.orientation as any)?.lock === 'function') {
                await (window.screen.orientation as any).lock('landscape');
            }
        }
    } catch (err) {
        console.error("Could not change screen orientation: ", err);
    }
  };


   const handleProgressContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (error || !progressContainerRef.current || !videoRef.current || !duration) return;

      const rect = progressContainerRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const newTime = (clickX / width) * duration;

      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    };

  const handlePlaybackRateChange = (rate: number) => {
      if(videoRef.current) videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
  }

  const handleQualityChange = (levelIndex: number) => {
    if (hlsInstanceRef.current) {
        hlsInstanceRef.current.currentLevel = levelIndex;
        setCurrentQualityIndex(levelIndex);
        if (levelIndex !== -1) {
            setAutoQualityHeight(null);
        }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const targetNodeName = (e.target as HTMLElement).nodeName;
    if (targetNodeName === 'INPUT' || targetNodeName === 'TEXTAREA' || targetNodeName === 'SELECT' || !!error) {
        return;
    }

    if (e.key === ' ' && targetNodeName === 'BUTTON') {
        return;
    }
    
    // Prevent default browser actions for shortcuts
    if ([' ', 'ArrowLeft', 'ArrowRight', 'f', 'm'].includes(e.key)) {
        e.preventDefault();
    }

    switch (e.key) {
        case 'ArrowLeft':
            skip(-10);
            break;
        case 'ArrowRight':
            skip(10);
            break;
        case ' ':
            togglePlayPause();
            break;
        case 'f':
            toggleFullscreen();
            break;
        case 'm':
            if (videoRef.current) {
                videoRef.current.muted = !videoRef.current.muted;
                setIsMuted(videoRef.current.muted);
            }
            break;
    }
  };

  React.useEffect(() => {
    if (playerContainerRef.current) {
      playerContainerRef.current.focus();
    }
  }, []);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    if (hlsInstanceRef.current) hlsInstanceRef.current.destroy();
    setAvailableQualities([]);
    
    if (window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls();
        hlsInstanceRef.current = hls;
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(window.Hls.Events.MANIFEST_PARSED, (event, data) => {
            if (isAutoPlayOn) video.play().catch(() => console.log('Autoplay was prevented.'));
            if (hls.levels && hls.levels.length > 0) {
                const qualities = hls.levels.map((level, index) => ({
                    height: level.height,
                    index: index
                })).filter((q, i, a) => a.findIndex(t => t.height === q.height) === i)
                 .sort((a,b) => b.height - a.height);
                setAvailableQualities(qualities);
                if (hls.currentLevel !== -1) {
                     setAutoQualityHeight(hls.levels[hls.currentLevel].height);
                }
            }
        });
        hls.on(window.Hls.Events.LEVEL_SWITCHED, (event, data) => {
            if (hlsInstanceRef.current?.currentLevel === -1) {
                setAutoQualityHeight(hls.levels[data.level].height);
            }
            setCurrentQualityIndex(hlsInstanceRef.current?.currentLevel ?? -1);
        });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
        video.addEventListener('loadedmetadata', () => { if (isAutoPlayOn) video.play().catch(() => console.log('Autoplay was prevented.')) });
    }
    
    setIntroSkipped(false);
    setOutroSkipped(false);

    return () => { if (hlsInstanceRef.current) hlsInstanceRef.current.destroy() };
  }, [src, isAutoPlayOn]);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updatePlayState = () => setIsPlaying(!video.paused);
    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);
    const handleEnded = () => { if (isAutoNextOn) onEnded() };
    const updateBuffer = () => {
        if (video.buffered.length > 0 && video.duration > 0) {
            const bufferedEnd = video.buffered.end(video.buffered.length - 1);
            const bufferedPercentage = (bufferedEnd / video.duration) * 100;
            setBuffered(bufferedPercentage);
        }
    };

    video.addEventListener('play', updatePlayState);
    video.addEventListener('pause', updatePlayState);
    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('progress', updateBuffer);
    video.addEventListener('timeupdate', updateBuffer);

    return () => {
        video.removeEventListener('play', updatePlayState);
        video.removeEventListener('pause', updatePlayState);
        video.removeEventListener('timeupdate', updateTime);
        video.removeEventListener('loadedmetadata', updateDuration);
        video.removeEventListener('ended', handleEnded);
        video.removeEventListener('progress', updateBuffer);
        video.removeEventListener('timeupdate', updateBuffer);
    };
  }, [isAutoNextOn, onEnded]);
  
  React.useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !video.textTracks) return;
    for (let i = 0; i < video.textTracks.length; i++) {
        video.textTracks[i].mode = areCaptionsOn ? 'showing' : 'hidden';
    }
  }, [areCaptionsOn, currentTime]);

  React.useEffect(() => {
    if (error) {
        setIsErrorPopupVisible(true);
        const timer = setTimeout(() => {
            setIsErrorPopupVisible(false);
        }, 3000);
        if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
        }
        return () => clearTimeout(timer);
    } else {
        setIsErrorPopupVisible(false);
    }
  }, [error]);

  return (
    <div ref={playerContainerRef} tabIndex={0} onKeyDown={handleKeyDown} onClick={handleVideoWrapperClick} onMouseMove={handleMouseMove} onMouseLeave={() => { if(isPlaying && !error && !isSettingsOpen) setAreControlsVisible(false) }} className={`relative w-full aspect-video bg-black rounded-lg overflow-hidden group/player ${isLightOff ? 'z-50' : ''} focus:outline-none`}>
      <video ref={videoRef} controls={false} className="w-full h-full" crossOrigin="anonymous">
        {subtitles.map((sub, index) => ( <track key={sub.lang + index} kind="subtitles" src={sub.url} srcLang={sub.lang.toLowerCase()} label={sub.lang}/> ))}
      </video>

      {/* Error Popup */}
      {isErrorPopupVisible && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-600/80 text-white px-4 py-2 rounded-lg text-sm z-50 shadow-lg animate-pulse">
            {error}
        </div>
      )}

      {/* Loading Spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 z-30 pointer-events-none">
            <Spinner size="w-12 h-12" />
             {autoSwitchMessage ? (
                <p className="text-white mt-4 text-sm font-medium">{autoSwitchMessage}</p>
            ) : (
                <p className="text-white mt-4 text-sm font-medium">Loading video...</p>
            )}
        </div>
      )}

      {/* Seek Feedback */}
      {seekInfo && (
          <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${seekInfo.visible ? 'opacity-100' : 'opacity-0'}`}>
              <div className="flex items-center justify-center bg-black/50 rounded-full w-24 h-24 sm:w-28 sm:h-28">
                  {seekInfo.direction === 'forward' ? <SeekForwardIcon /> : <SeekRewindIcon />}
              </div>
          </div>
      )}

      {/* Skip Buttons */}
      <div className="absolute bottom-20 right-4 z-20 flex flex-col items-end gap-2">
          {/* Skip Intro Button */}
          {intro && intro.end > 0 && currentTime >= intro.start && currentTime <= intro.end && !introSkipped && (
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent toggling controls
                if (videoRef.current) {
                  videoRef.current.currentTime = intro.end;
                }
                setIntroSkipped(true);
              }}
              className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-all flex items-center"
            >
              <SkipIntroIcon />
              Skip Intro
            </button>
          )}

           {/* Skip Outro Button */}
          {outro && outro.start > 0 && currentTime >= outro.start && currentTime <= outro.end && !outroSkipped && (
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent toggling controls
                if (videoRef.current) {
                  videoRef.current.currentTime = videoRef.current.duration;
                }
                setOutroSkipped(true);
              }}
              className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-all flex items-center"
            >
              <i className="ri-skip-end-line text-lg mr-1"></i>
              Skip Outro
            </button>
          )}
      </div>

      <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${areControlsVisible || !!error || isSettingsOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-3 text-white">
            <button onClick={onToggleLight} className="flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1 bg-black/50 rounded-md hover:bg-black/80 transition-colors text-xs">
                <LightOnIcon /> <span className="hidden sm:inline">Light {isLightOff ? 'On' : 'Off'}</span>
            </button>
            <button onClick={() => setIsAutoPlayOn(!isAutoPlayOn)} className="flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1 bg-black/50 rounded-md hover:bg-black/80 transition-colors text-xs">
                <AutoPlayIcon /> <span className="hidden sm:inline">Auto Play {isAutoPlayOn ? 'On' : 'Off'}</span>
            </button>
             <button onClick={() => setIsAutoNextOn(!isAutoNextOn)} className="flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1 bg-black/50 rounded-md hover:bg-black/80 transition-colors text-xs">
                <AutoNextIcon /> <span className="hidden sm:inline">Auto Next {isAutoNextOn ? 'On' : 'Off'}</span>
            </button>
        </div>

        {/* Center Controls */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex items-center gap-8 sm:gap-12 text-white">
                <button onClick={(e) => { e.stopPropagation(); skip(-10); }} className="p-2 sm:p-3 bg-black/50 rounded-full hover:bg-black/80 transition-colors pointer-events-auto disabled:opacity-50" aria-label="Rewind 10 seconds" disabled={!!error}>
                    <Rewind10Icon />
                </button>
                {error ? (
                    <button onClick={(e) => { e.stopPropagation(); onRetry(); }} className="p-3 sm:p-4 bg-black/50 rounded-full hover:bg-black/80 transition-transform active:scale-90 pointer-events-auto" aria-label={'Retry'}>
                        <RestartIcon />
                    </button>
                ) : (
                    <button onClick={(e) => { e.stopPropagation(); togglePlayPause(); }} className="p-3 sm:p-4 bg-black/50 rounded-full hover:bg-black/80 transition-transform active:scale-90 pointer-events-auto" aria-label={isPlaying ? 'Pause' : 'Play'}>
                        {isPlaying ? <PauseIcon /> : <PlayIcon />}
                    </button>
                )}
                <button onClick={(e) => { e.stopPropagation(); skip(10); }} className="p-2 sm:p-3 bg-black/50 rounded-full hover:bg-black/80 transition-colors pointer-events-auto disabled:opacity-50" aria-label="Forward 10 seconds" disabled={!!error}>
                    <Forward10Icon />
                </button>
            </div>
        </div>
        
        {/* Rotate Button (Mobile Only) */}
        <button
            onClick={(e) => { e.stopPropagation(); handleRotate(); }}
            className="absolute top-1/2 right-4 -translate-y-1/2 p-2 sm:p-3 bg-black/50 rounded-full hover:bg-black/80 transition-colors pointer-events-auto md:hidden"
            aria-label="Rotate screen to landscape"
        >
            <RotateIcon />
        </button>


        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white bg-gradient-to-t from-black/80 to-transparent">
          <div className="text-sm font-semibold mb-1">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
          <div
            ref={progressContainerRef}
            onClick={handleProgressContainerClick}
            className={`w-full h-4 flex items-center group/progress ${!!error ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
              <div className="relative w-full h-1 bg-white/20 rounded-lg">
                  {/* Buffer Progress */}
                  <div
                      className="absolute top-0 left-0 h-full bg-gray-400 rounded-lg"
                      style={{ width: `${buffered}%` }}
                  />
                  {/* Watched Progress */}
                  <div
                      className="absolute top-0 left-0 h-full bg-[#ff4e4e] rounded-lg"
                      style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
                  />
                  {/* Seek Handle */}
                  <div
                      className="absolute top-1/2 h-3 w-3 bg-white rounded-full -translate-y-1/2 -translate-x-1/2 opacity-0 group-hover/progress:opacity-100 transition-opacity"
                      style={{ left: `${(currentTime / duration) * 100 || 0}%` }}
                  />
              </div>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-4">
               <button onClick={onPrevEpisode} disabled={isPrevDisabled || !!error} className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Previous episode">
                  <PrevEpisodeIcon />
              </button>
              <button onClick={onNextEpisode} disabled={isNextDisabled || !!error} className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Next episode">
                  <NextEpisodeIcon />
              </button>

               <div className="flex items-center group/volume relative">
                <button onClick={handleVolumeIconClick} className="p-2">
                  {isMuted || volume === 0 ? <VolumeOffIcon /> : <VolumeHighIcon />}
                </button>
                <div 
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-black/70 backdrop-blur-sm rounded-lg p-2 pt-4 pb-4 transition-all duration-200 origin-bottom 
                    ${isVolumeSliderOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'} 
                    group-hover/volume:opacity-100 group-hover/volume:scale-y-100 group-hover/volume:pointer-events-auto`}
                >
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-1.5 h-24 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white [-webkit-appearance:slider-vertical]"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <button onClick={() => setIsSettingsOpen(prev => !prev)} className="p-2 hover:bg-white/20 rounded-md"><SettingsIcon /></button>
                <div
                    onClick={(e) => e.stopPropagation()}
                    className={`settings-menu-content absolute bottom-full right-0 mb-3 bg-black/80 backdrop-blur-md rounded-lg shadow-lg w-56 h-56 z-50 transition-all duration-200 ease-out transform origin-bottom-right flex flex-col ${
                    isSettingsOpen
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-95 pointer-events-none'
                    }`}
                >
                    <div className="flex justify-between items-center px-4 py-2 border-b border-white/10 flex-shrink-0">
                        <div className="flex items-center gap-4 text-xl text-gray-400">
                             <button onClick={() => setActiveSettingsTab('quality')} className={`p-1 rounded-md ${activeSettingsTab === 'quality' ? 'text-white' : 'hover:text-white'}`}><i className="ri-signal-wifi-line"></i></button>
                             <button onClick={() => setActiveSettingsTab('captions')} className={`p-1 rounded-md ${activeSettingsTab === 'captions' ? 'text-white' : 'hover:text-white'}`}><i className="ri-closed-captioning-line"></i></button>
                             <button onClick={() => setActiveSettingsTab('speed')} className={`p-1 rounded-md ${activeSettingsTab === 'speed' ? 'text-white' : 'hover:text-white'}`}><i className="ri-time-line"></i></button>
                        </div>
                        <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10">
                            <i className="ri-close-line text-xl"></i>
                        </button>
                    </div>

                    <div className="p-2 overflow-y-auto scrollbar-hide flex-grow">
                        {activeSettingsTab === 'quality' && (
                            <>
                                <button
                                    onClick={() => handleQualityChange(-1)}
                                    className="w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-4 text-gray-200 hover:bg-white/10"
                                >
                                    <span className={`w-4 text-center font-bold text-lg leading-none ${currentQualityIndex === -1 ? 'text-white' : 'text-transparent'}`}>•</span>
                                    <span>Auto {autoQualityHeight ? `(${autoQualityHeight}p)` : ''}</span>
                                </button>
                                {availableQualities.map(quality => (
                                    <button
                                        key={quality.index}
                                        onClick={() => handleQualityChange(quality.index)}
                                        className="w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-4 text-gray-200 hover:bg-white/10"
                                    >
                                        <span className={`w-4 text-center font-bold text-lg leading-none ${currentQualityIndex === quality.index ? 'text-white' : 'text-transparent'}`}>•</span>
                                        <span>{quality.height}p</span>
                                    </button>
                                ))}
                            </>
                        )}
                        {activeSettingsTab === 'speed' && [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map(rate => (
                            <button
                                key={rate}
                                onClick={() => handlePlaybackRateChange(rate)}
                                className="w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-4 text-gray-200 hover:bg-white/10"
                            >
                                <span className={`w-4 text-center font-bold text-lg leading-none ${playbackRate === rate ? 'text-white' : 'text-transparent'}`}>•</span>
                                <span>{`${rate}x`}</span>
                            </button>
                        ))}
                        {activeSettingsTab === 'captions' && (
                           <>
                                <button onClick={() => setAreCaptionsOn(true)} className="w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-4 text-gray-200 hover:bg-white/10">
                                     <span className={`w-4 text-center font-bold text-lg leading-none ${areCaptionsOn ? 'text-white' : 'text-transparent'}`}>•</span>
                                     <span>On</span>
                                </button>
                                <button onClick={() => setAreCaptionsOn(false)} className="w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-4 text-gray-200 hover:bg-white/10">
                                     <span className={`w-4 text-center font-bold text-lg leading-none ${!areCaptionsOn ? 'text-white' : 'text-transparent'}`}>•</span>
                                     <span>Off</span>
                                </button>
                           </>
                        )}
                    </div>
                </div>
              </div>

              <button onClick={toggleFullscreen} className="p-2 hover:bg-white/20 rounded-md">{isFullscreen ? <FullscreenExitIcon /> : <FullscreenEnterIcon />}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
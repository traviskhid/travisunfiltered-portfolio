import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageLoadEventData,
  ImageSourcePropType,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native';
import { ResizeMode, Video, VideoReadyForDisplayEvent } from 'expo-av';
import { Colors } from '../theme/tokens';

interface ResponsiveMediaBoxProps {
  uri?: string;
  source?: ImageSourcePropType;
  mediaType: 'image' | 'video';
  posterUrl?: string;
  maxHeight: number;
  fallbackUri?: string;
  videoRef?: React.RefObject<Video>;
  interactiveVideo?: boolean;
  darkBackground?: boolean;
  children?: React.ReactNode;
}

const DEFAULT_RATIO = 16 / 10;

export const ResponsiveMediaBox: React.FC<ResponsiveMediaBoxProps> = ({
  uri = '',
  source,
  mediaType,
  posterUrl,
  maxHeight,
  fallbackUri,
  videoRef,
  interactiveVideo = false,
  darkBackground = false,
  children,
}) => {
  const [aspectRatio, setAspectRatio] = useState<number>(DEFAULT_RATIO);
  const [failed, setFailed] = useState(false);

  const activeUri = failed && fallbackUri ? fallbackUri : uri;

  useEffect(() => {
    setFailed(false);

    if (source && mediaType !== 'video') {
      if (typeof Image.resolveAssetSource === 'function') {
        const resolved = Image.resolveAssetSource(source);
        if (resolved && resolved.width > 0 && resolved.height > 0) {
          setAspectRatio(resolved.width / resolved.height);
          return;
        }
      }
      if (
        typeof source === 'object' &&
        !Array.isArray(source) &&
        'width' in source &&
        'height' in source &&
        typeof source.width === 'number' &&
        typeof source.height === 'number' &&
        source.width > 0 &&
        source.height > 0
      ) {
        setAspectRatio(source.width / source.height);
        return;
      }
      setAspectRatio(1);
      return;
    }

    setAspectRatio(DEFAULT_RATIO);

    const probeUri = mediaType === 'video' ? posterUrl : uri;
    if (!probeUri) return;

    let cancelled = false;
    Image.getSize(
      probeUri,
      (w, h) => {
        if (!cancelled && w > 0 && h > 0) {
          setAspectRatio(w / h);
        }
      },
      () => {
        // Ignore network/CORS getSize failures; onLoad / onReadyForDisplay handles it
      }
    );

    return () => {
      cancelled = true;
    };
  }, [uri, source, posterUrl, mediaType]);

  const handleImageLoad = (e: NativeSyntheticEvent<ImageLoadEventData>) => {
    const src = e.nativeEvent?.source;
    if (src && src.width > 0 && src.height > 0) {
      setAspectRatio(src.width / src.height);
      return;
    }
    const target = (e as unknown as { target?: { naturalWidth?: number; naturalHeight?: number } })
      ?.target;
    if (target && target.naturalWidth && target.naturalHeight) {
      setAspectRatio(target.naturalWidth / target.naturalHeight);
    }
  };

  const handleVideoReady = (e: VideoReadyForDisplayEvent) => {
    const nat = e?.naturalSize;
    if (nat && nat.width > 0 && nat.height > 0) {
      setAspectRatio(nat.width / nat.height);
      return;
    }
    const target = (e as unknown as { target?: { videoWidth?: number; videoHeight?: number } })
      ?.target;
    if (target && target.videoWidth && target.videoHeight) {
      setAspectRatio(target.videoWidth / target.videoHeight);
    }
  };

  const imageSource: ImageSourcePropType =
    !failed && source ? source : { uri: activeUri };

  return (
    <View
      style={[
        styles.frame,
        darkBackground ? styles.darkBg : styles.lightBg,
        { aspectRatio, maxHeight },
      ]}
    >
      {mediaType === 'video' ? (
        <>
          {Boolean(posterUrl) && !interactiveVideo && (
            <Image
              source={{ uri: posterUrl }}
              style={[styles.media, { maxHeight }]}
              resizeMode="contain"
            />
          )}
          <Video
            ref={videoRef}
            source={{ uri }}
            posterSource={posterUrl ? { uri: posterUrl } : undefined}
            usePoster={Boolean(posterUrl)}
            resizeMode={ResizeMode.CONTAIN}
            useNativeControls={interactiveVideo}
            shouldPlay={interactiveVideo}
            isMuted={!interactiveVideo}
            isLooping={!interactiveVideo}
            onReadyForDisplay={handleVideoReady}
            style={[styles.media, { maxHeight }]}
            videoStyle={[styles.media, { maxHeight }]}
          />
        </>
      ) : (
        <Image
          source={imageSource}
          style={[styles.media, { maxHeight }]}
          resizeMode="contain"
          onLoad={handleImageLoad}
          onError={() => {
            if (!failed && fallbackUri) setFailed(true);
          }}
        />
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  lightBg: {
    backgroundColor: Colors.alabaster,
  },
  darkBg: {
    backgroundColor: Colors.obsidian,
  },
  media: {
    width: '100%',
    height: '100%',
  },
});

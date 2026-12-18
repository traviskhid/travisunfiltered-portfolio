import React, { useRef, useState } from 'react';
import { PanResponder, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';

interface Point {
  x: number;
  y: number;
}

interface GestureOverlayProps {
  children: React.ReactNode;
  onUnlockVault: () => void;
}

function evaluateGesture(pts: Point[]): boolean {
  if (pts.length < 10) return false;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const width = maxX - minX;
  const height = maxY - minY;
  if (width < 65 || height < 65) return false;

  const simplified: Point[] = [pts[0]];
  const stepDist = Math.max(width, height) * 0.18;
  for (let i = 1; i < pts.length; i++) {
    const last = simplified[simplified.length - 1];
    const dist = Math.hypot(pts[i].x - last.x, pts[i].y - last.y);
    if (dist >= stepDist) simplified.push(pts[i]);
  }
  if (simplified.length < 3) return false;

  let turns = 0;
  for (let i = 1; i < simplified.length - 1; i++) {
    const v1x = simplified[i].x - simplified[i - 1].x;
    const v1y = simplified[i].y - simplified[i - 1].y;
    const v2x = simplified[i + 1].x - simplified[i].x;
    const v2y = simplified[i + 1].y - simplified[i].y;
    const dot = v1x * v2x + v1y * v2y;
    const mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
    if (mag > 0 && dot / mag < 0.35) {
      turns++;
    }
  }

  const start = pts[0];
  const end = pts[pts.length - 1];
  const mid = pts[Math.floor(pts.length / 2)];

  const isV =
    mid.y - start.y > height * 0.55 &&
    mid.y - end.y > height * 0.55 &&
    end.x - start.x > width * 0.55;

  const isZ = turns >= 2 && end.y - start.y > height * 0.5;

  return isV || isZ;
}

export const GestureOverlay: React.FC<GestureOverlayProps> = ({
  children,
  onUnlockVault,
}) => {
  const { width, height } = useWindowDimensions();
  const [strokePoints, setStrokePoints] = useState<Point[]>([]);

  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDrawingRef = useRef(false);
  const pointsRef = useRef<Point[]>([]);

  const clearHoldTimer = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const resetGesture = () => {
    clearHoldTimer();
    isDrawingRef.current = false;
    pointsRef.current = [];
    setStrokePoints([]);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onStartShouldSetPanResponderCapture: (evt) => {
        clearHoldTimer();
        const { pageX, pageY } = evt.nativeEvent;
        pointsRef.current = [{ x: pageX, y: pageY }];
        holdTimerRef.current = setTimeout(() => {
          isDrawingRef.current = true;
          setStrokePoints([...pointsRef.current]);
        }, 380);
        return false;
      },
      onMoveShouldSetPanResponder: () => isDrawingRef.current,
      onMoveShouldSetPanResponderCapture: (evt) => {
        if (isDrawingRef.current) return true;
        if (pointsRef.current.length === 1) {
          const { pageX, pageY } = evt.nativeEvent;
          const moved = Math.hypot(
            pageX - pointsRef.current[0].x,
            pageY - pointsRef.current[0].y
          );
          if (moved > 14) {
            clearHoldTimer();
          }
        }
        return false;
      },
      onPanResponderMove: (evt) => {
        if (!isDrawingRef.current) return;
        const { pageX, pageY } = evt.nativeEvent;
        const next = [...pointsRef.current, { x: pageX, y: pageY }];
        pointsRef.current = next;
        setStrokePoints(next);
      },
      onPanResponderRelease: () => {
        if (isDrawingRef.current) {
          const matched = evaluateGesture(pointsRef.current);
          resetGesture();
          if (matched) {
            onUnlockVault();
          }
        } else {
          resetGesture();
        }
      },
      onPanResponderTerminate: () => {
        resetGesture();
      },
    })
  ).current;

  const polylinePoints = strokePoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <View style={styles.root} {...panResponder.panHandlers}>
      {children}
      {strokePoints.length >= 2 && (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Svg width={width} height={height}>
            <Polyline
              points={polylinePoints}
              fill="none"
              stroke="rgba(30, 64, 175, 0.45)"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

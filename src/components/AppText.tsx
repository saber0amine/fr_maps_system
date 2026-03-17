import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { palette } from '@/src/theme/colors';

export function AppTitle(props: TextProps) {
  return <Text {...props} style={[styles.title, props.style]} />;
}

export function AppSubtitle(props: TextProps) {
  return <Text {...props} style={[styles.subtitle, props.style]} />;
}

export function AppBody(props: TextProps) {
  return <Text {...props} style={[styles.body, props.style]} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '800', color: palette.text },
  subtitle: { fontSize: 18, fontWeight: '700', color: palette.text },
  body: { fontSize: 15, color: palette.textSoft, lineHeight: 22 },
});

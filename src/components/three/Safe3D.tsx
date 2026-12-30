'use client';
import { Component, type ReactNode } from 'react';
/** If a 3D file can’t be loaded or drawn, the page keeps its picture instead of failing. */
export class Safe3D extends Component<{ children: ReactNode; onFail: () => void }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.bad ? null : this.props.children; }
}

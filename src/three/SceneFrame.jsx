import React, { Component, Suspense, useMemo } from 'react';
import use3DCapability from './use3DCapability';

const lazyCache = new Map();

function getLazyComponent(id, load) {
  if (!lazyCache.has(id)) lazyCache.set(id, React.lazy(load));
  return lazyCache.get(id);
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {}

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function SceneFrame({
  id,
  load,
  fallback,
  forceFallback = false,
  loadingLabel = 'Preparing cinematic scene…',
  className = '',
  sceneProps = {},
}) {
  const capability = use3DCapability({ forceFallback });
  const LazyScene = useMemo(() => getLazyComponent(id, load), [id, load]);

  if (!capability.enabled) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div className={className}>
      <SceneErrorBoundary fallback={fallback}>
        <Suspense
          fallback={
            <div className="flex min-h-[260px] items-center justify-center rounded-3xl bg-navy/80 text-xs uppercase tracking-[0.25em] text-gold/80">
              {loadingLabel}
            </div>
          }
        >
          <LazyScene
            dpr={capability.dpr}
            reducedMotion={capability.reducedMotion}
            mobile={capability.mobile}
            {...sceneProps}
          />
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
}

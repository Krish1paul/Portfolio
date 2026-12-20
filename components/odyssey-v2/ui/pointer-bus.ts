// Shared pointer tracking + single coordinated requestAnimationFrame driver
// Used by both FluidBlobCursor and WordmarkFluidReveal to avoid duplicate
// DOM listeners and competing animation loops on /3d.

export interface PointerSnapshot {
	x: number;
	y: number;
	prevX: number;
	prevY: number;
	vx: number;
	vy: number;
	speed: number;
	insideWindow: boolean;
	overWordmark: boolean;
	overWorkCard: boolean;
	overInteractive: boolean;
	overText: boolean;
	lastMoveTime: number;
}

export interface FluidEngineSubscriber {
	/** Called on every shared RAF tick while active. Return true to keep RAF running, false to sleep. */
	onFrame: (now: number, dt: number, pointer: PointerSnapshot) => boolean;
	/** Optional callback when pointer moves (no heavy work; just wake engine if needed). */
	onPointerMove?: (pointer: PointerSnapshot) => void;
	/** Optional callback when tab visibility changes. */
	onVisibilityChange?: (visible: boolean) => void;
}

class PointerBus {
	private subscribers = new Set<FluidEngineSubscriber>();
	private listening = false;
	private rafId: number | null = null;
	private lastFrameTime = 0;
	private tabVisible = true;

	private snapshot: PointerSnapshot = {
		x: -999,
		y: -999,
		prevX: -999,
		prevY: -999,
		vx: 0,
		vy: 0,
		speed: 0,
		insideWindow: false,
		overWordmark: false,
		overWorkCard: false,
		overInteractive: false,
		overText: false,
		lastMoveTime: 0,
	};

	subscribe(sub: FluidEngineSubscriber): () => void {
		this.subscribers.add(sub);
		this.ensureListeners();

		return () => {
			this.subscribers.delete(sub);
			if (this.subscribers.size === 0) {
				this.teardownListeners();
			}
		};
	}

	wake() {
		if (!this.tabVisible || this.rafId !== null || this.subscribers.size === 0) return;
		this.lastFrameTime = performance.now();
		this.rafId = requestAnimationFrame(this.tick);
	}

	getSnapshot(): PointerSnapshot {
		return this.snapshot;
	}

	private ensureListeners() {
		if (this.listening || typeof window === 'undefined') return;
		this.listening = true;
		this.tabVisible = !document.hidden;
		window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
		document.addEventListener('mouseleave', this.handleMouseLeave);
		document.addEventListener('visibilitychange', this.handleVisibilityChange);
	}

	private teardownListeners() {
		if (!this.listening || typeof window === 'undefined') return;
		this.listening = false;
		if (this.rafId !== null) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
		window.removeEventListener('pointermove', this.handlePointerMove);
		document.removeEventListener('mouseleave', this.handleMouseLeave);
		document.removeEventListener('visibilitychange', this.handleVisibilityChange);
	}

	private handlePointerMove = (e: PointerEvent) => {
		// Never activate mouse fluid simulation on touch scrolling
		if (e.pointerType === 'touch') return;

		const now = performance.now();
		const s = this.snapshot;

		if (!s.insideWindow) {
			s.prevX = e.clientX;
			s.prevY = e.clientY;
			s.insideWindow = true;
		} else {
			s.prevX = s.x;
			s.prevY = s.y;
		}

		s.x = e.clientX;
		s.y = e.clientY;
		s.vx = s.x - s.prevX;
		s.vy = s.y - s.prevY;
		s.speed = Math.hypot(s.vx, s.vy);
		s.lastMoveTime = now;

		const target = e.target as HTMLElement | null;
		s.overWordmark = Boolean(target?.closest('[data-fluid-wordmark]'));
		s.overWorkCard = Boolean(target?.closest('[data-work-card]'));
		s.overInteractive = Boolean(target?.closest('a, button, [role="button"]'));
		s.overText = Boolean(target?.closest('p, li, h1, h2, h3, blockquote'));

		this.subscribers.forEach((sub) => {
			sub.onPointerMove?.(s);
		});

		this.wake();
	};

	private handleMouseLeave = () => {
		this.snapshot.insideWindow = false;
		this.snapshot.overWordmark = false;
		this.snapshot.overWorkCard = false;
		this.snapshot.vx = 0;
		this.snapshot.vy = 0;
		this.snapshot.speed = 0;
		this.wake();
	};

	private handleVisibilityChange = () => {
		this.tabVisible = !document.hidden;
		if (!this.tabVisible && this.rafId !== null) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
		this.subscribers.forEach((sub) => {
			sub.onVisibilityChange?.(this.tabVisible);
		});
		if (this.tabVisible) {
			this.wake();
		}
	};

	private tick = (now: number) => {
		if (!this.tabVisible || this.subscribers.size === 0) {
			this.rafId = null;
			return;
		}

		const dt = Math.min(0.033, Math.max(0.008, (now - this.lastFrameTime) * 0.001));
		this.lastFrameTime = now;

		let keepAlive = false;
		this.subscribers.forEach((sub) => {
			if (sub.onFrame(now, dt, this.snapshot)) {
				keepAlive = true;
			}
		});

		if (keepAlive) {
			this.rafId = requestAnimationFrame(this.tick);
		} else {
			this.rafId = null;
		}
	};
}

export const pointerBus = new PointerBus();

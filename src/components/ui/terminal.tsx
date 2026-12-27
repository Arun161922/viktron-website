import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type RefAttributes,
} from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type DOMMotionComponents,
  type HTMLMotionProps,
  type MotionProps,
} from 'framer-motion';
import { cn } from '../../lib/utils';

interface SequenceContextValue {
  completeItem: (index: number) => void;
  activeIndex: number;
  sequenceStarted: boolean;
}

const SequenceContext = createContext<SequenceContextValue | null>(null);
const useSequence = () => useContext(SequenceContext);

const ItemIndexContext = createContext<number | null>(null);
const useItemIndex = () => useContext(ItemIndexContext);

const motionElements = {
  article: motion.article,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  span: motion.span,
} as const;

type MotionElementType = Extract<keyof DOMMotionComponents, keyof typeof motionElements>;
type TerminalTypingMotionComponent = ComponentType<
  Omit<HTMLMotionProps<'span'>, 'ref'> & RefAttributes<HTMLElement>
>;

interface AnimatedSpanProps extends MotionProps {
  /** Content to be faded in. */
  children: React.ReactNode;
  /** Delay in ms before animation starts (used when `sequence` is `false`). */
  delay?: number;
  /** Custom CSS class for styling. */
  className?: string;
  /** If `true`, waits for viewport visibility before animating when unsequenced. */
  startOnView?: boolean;
}

export const AnimatedSpan = ({
  children,
  delay = 0,
  className,
  startOnView = false,
  onAnimationComplete,
  ...props
}: AnimatedSpanProps) => {
  const prefersReducedMotion = useReducedMotion();
  const elementRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(elementRef as React.RefObject<Element>, {
    amount: 0.25,
    once: true,
  });

  const sequence = useSequence();
  const itemIndex = useItemIndex();
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!sequence || itemIndex === null) return;
    if (!sequence.sequenceStarted) return;
    if (hasStarted) return;
    if (sequence.activeIndex === itemIndex) {
      setHasStarted(true);
    }
  }, [sequence, hasStarted, itemIndex]);

  useEffect(() => {
    if (!prefersReducedMotion || !sequence || itemIndex === null) return;
    if (sequence.activeIndex === itemIndex) {
      sequence.completeItem(itemIndex);
    }
  }, [prefersReducedMotion, sequence, itemIndex]);

  const shouldAnimate =
    prefersReducedMotion || (sequence ? hasStarted : startOnView ? isInView : true);

  return (
    <motion.div
      ref={elementRef}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -4 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: -4 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.28, delay: sequence || prefersReducedMotion ? 0 : delay / 1000 }}
      className={cn('grid text-[13px] font-normal tracking-tight leading-relaxed', className)}
      onAnimationComplete={(definition) => {
        onAnimationComplete?.(definition);
        if (!sequence || itemIndex === null || !hasStarted) return;
        sequence.completeItem(itemIndex);
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface TypingAnimationProps extends Omit<MotionProps, 'children'> {
  /** Text to be typed. */
  children: string;
  /** Custom CSS class for styling. */
  className?: string;
  /** Milliseconds per character. */
  duration?: number;
  /** Delay in ms before typing starts (used when `sequence` is `false`). */
  delay?: number;
  /** The component type to render. */
  as?: MotionElementType;
  /** If `true`, waits for viewport visibility before typing when unsequenced. */
  startOnView?: boolean;
}

export const TypingAnimation = ({
  children,
  className,
  duration = 45,
  delay = 0,
  as: Component = 'span',
  startOnView = true,
  ...props
}: TypingAnimationProps) => {
  if (typeof children !== 'string') {
    throw new Error('TypingAnimation: children must be a string.');
  }

  const prefersReducedMotion = useReducedMotion();
  const MotionComponent = motionElements[Component] as TerminalTypingMotionComponent;

  const [displayedText, setDisplayedText] = useState<string>(
    prefersReducedMotion ? children : '',
  );
  const [started, setStarted] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(elementRef as React.RefObject<Element>, {
    amount: 0.25,
    once: true,
  });

  const sequence = useSequence();
  const itemIndex = useItemIndex();
  const hasSequence = sequence !== null;
  const sequenceStarted = sequence?.sequenceStarted ?? false;
  const sequenceActiveIndex = sequence?.activeIndex ?? null;

  const sequenceCompleteItemRef = useRef<SequenceContextValue['completeItem'] | null>(null);
  const sequenceItemIndexRef = useRef<number | null>(null);

  useEffect(() => {
    sequenceCompleteItemRef.current = sequence?.completeItem ?? null;
    sequenceItemIndexRef.current = itemIndex;
  }, [sequence?.completeItem, itemIndex]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(children);
      if (hasSequence && itemIndex !== null && sequenceActiveIndex === itemIndex) {
        sequenceCompleteItemRef.current?.(itemIndex);
      }
      return;
    }

    let startTimeout: ReturnType<typeof setTimeout> | null = null;
    if (hasSequence && itemIndex !== null) {
      if (sequenceStarted && !started && sequenceActiveIndex === itemIndex) {
        setStarted(true);
      }
    } else if (!startOnView || isInView) {
      startTimeout = setTimeout(() => setStarted(true), delay);
    }

    return () => {
      if (startTimeout !== null) clearTimeout(startTimeout);
    };
  }, [
    children,
    delay,
    startOnView,
    isInView,
    started,
    hasSequence,
    sequenceActiveIndex,
    sequenceStarted,
    itemIndex,
    prefersReducedMotion,
  ]);

  useEffect(() => {
    if (prefersReducedMotion || !started) return;

    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < children.length) {
        setDisplayedText(children.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingEffect);
        const completeItem = sequenceCompleteItemRef.current;
        const currentItemIndex = sequenceItemIndexRef.current;
        if (completeItem && currentItemIndex !== null) {
          completeItem(currentItemIndex);
        }
      }
    }, duration);

    return () => clearInterval(typingEffect);
  }, [children, duration, started, prefersReducedMotion]);

  return (
    <MotionComponent
      ref={elementRef}
      className={cn('text-[13px] font-medium tracking-tight', className)}
      {...props}
    >
      {displayedText}
    </MotionComponent>
  );
};

interface TerminalProps {
  /** Terminal content: a list of `TypingAnimation`/`AnimatedSpan`. */
  children: React.ReactNode;
  /** Custom CSS class for styling. */
  className?: string;
  /** Optional window label displayed in the top bar */
  title?: string;
  /** Enable auto sequencing so each line starts after the previous. */
  sequence?: boolean;
  /** Start sequencing when the terminal enters the viewport. */
  startOnView?: boolean;
}

export const Terminal = ({
  children,
  className,
  title = 'terminal',
  sequence = true,
  startOnView = true,
}: TerminalProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef as React.RefObject<Element>, {
    amount: 0.25,
    once: true,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const sequenceHasStarted = sequence ? !startOnView || isInView : false;

  const contextValue = useMemo<SequenceContextValue | null>(() => {
    if (!sequence) return null;
    return {
      completeItem: (index: number) => {
        setActiveIndex((current) => (index === current ? current + 1 : current));
      },
      activeIndex,
      sequenceStarted: sequenceHasStarted,
    };
  }, [sequence, activeIndex, sequenceHasStarted]);

  const wrappedChildren = useMemo(() => {
    if (!sequence) return children;
    const array = Children.toArray(children);
    return array.map((child, index) => (
      <ItemIndexContext.Provider key={index} value={index}>
        {child as React.ReactNode}
      </ItemIndexContext.Provider>
    ));
  }, [children, sequence]);

  const content = (
    <div
      ref={containerRef}
      className={cn(
        'z-0 w-full overflow-hidden rounded-[12px] border border-white/11 bg-[#0B0B0C] text-white shadow-[0_24px_60px_rgba(0,0,0,0.60)]',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#141416] px-4 py-3">
        <div className="flex flex-row items-center gap-x-2" aria-hidden="true">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/85" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/85" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#C6F432]/85" />
        </div>
        <span className="font-mono text-[11.5px] text-white/55">{title}</span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <pre className="overflow-x-auto p-5 sm:p-6">
        <code className="grid gap-y-2 font-mono">{wrappedChildren}</code>
      </pre>
    </div>
  );

  if (!sequence) return content;

  return <SequenceContext.Provider value={contextValue}>{content}</SequenceContext.Provider>;
};


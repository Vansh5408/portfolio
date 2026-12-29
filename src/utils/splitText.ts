import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

export interface SplitTextResult {
  lines: HTMLElement[];
  words: HTMLElement[];
  chars: HTMLElement[];
  masks: HTMLElement[];
  revert: () => void;
}

export interface SplitTextOptions {
  type?: 'lines' | 'words' | 'chars' | 'lines,words' | 'words,chars' | 'lines,words,chars';
  mask?: 'lines' | 'words' | 'chars';
  linesClass?: string;
  wordsClass?: string;
  charsClass?: string;
  autoSplit?: boolean;
  onSplit?: (instance: SplitText) => void;
}

/**
 * Splits target element text using GSAP SplitText while preserving
 * screen-reader accessibility (`aria: 'auto'`).
 */
export function splitElementText(
  target: HTMLElement | null,
  options: SplitTextOptions = {}
): SplitTextResult {
  if (!target) {
    return {
      lines: [],
      words: [],
      chars: [],
      masks: [],
      revert: () => {},
    };
  }

  const {
    type = 'lines,words',
    mask = 'lines',
    linesClass = 'split-line',
    wordsClass = 'split-word',
    charsClass = 'split-char',
    autoSplit = false,
    onSplit,
  } = options;

  try {
    const instance = SplitText.create(target, {
      type,
      mask,
      linesClass,
      wordsClass,
      charsClass,
      aria: 'auto',
      autoSplit,
      onSplit,
    });

    return {
      lines: instance.lines as HTMLElement[],
      words: instance.words as HTMLElement[],
      chars: instance.chars as HTMLElement[],
      masks: instance.masks as HTMLElement[],
      revert: () => instance.revert(),
    };
  } catch {
    return {
      lines: [],
      words: [],
      chars: [],
      masks: [],
      revert: () => {},
    };
  }
}

export { SplitText };

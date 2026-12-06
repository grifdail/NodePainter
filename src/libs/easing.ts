const ToOutIn = (inFn: (x: number) => number, outFn: (x: number) => number) => {
    return (x: number) => {
        return x < 0.5 ? outFn(x * 2) * 0.5 : 0.5 + inFn((x - 0.5) * 2) * 0.5;
    };
};

// Back
const BackIn = function (x: number) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return c3 * x * x * x - c1 * x * x;
};
const BackInOut = function (x: number) {
    const c1 = 1.70158;
    const c2 = c1 * 1.525;
    return x < 0.5 ? (Math.pow(2 * x, 2) * ((c2 + 1) * 2 * x - c2)) / 2 : (Math.pow(2 * x - 2, 2) * ((c2 + 1) * (x * 2 - 2) + c2) + 2) / 2;
};
const BackOut = function (x: number) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const BackOutIn = ToOutIn(BackIn, BackOut);

// Bounce
const BounceOut = function (x: number) {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (x < 1 / d1) {
        return n1 * x * x;
    } else if (x < 2 / d1) {
        return n1 * (x -= 1.5 / d1) * x + 0.75;
    } else if (x < 2.5 / d1) {
        return n1 * (x -= 2.25 / d1) * x + 0.9375;
    } else {
        return n1 * (x -= 2.625 / d1) * x + 0.984375;
    }
};
const BounceIn = function (x: number) {
    return 1 - BounceOut(1 - x);
};
const BounceInOut = function (x: number) {
    return x < 0.5 ? (1 - BounceOut(1 - 2 * x)) / 2 : (1 + BounceOut(2 * x - 1)) / 2;
};
const BounceOutIn = ToOutIn(BounceIn, BounceOut);

// Circ
const CircIn = function (x: number) {
    return 1 - Math.sqrt(1 - Math.pow(x, 2));
};
const CircInOut = function (x: number) {
    return x < 0.5 ? (1 - Math.sqrt(1 - Math.pow(2 * x, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * x + 2, 2)) + 1) / 2;
};
const CircOut = function (x: number) {
    return Math.sqrt(1 - Math.pow(x - 1, 2));
};
const CircOutIn = ToOutIn(CircIn, CircOut);

const ElasticIn = function (x: number) {
    const c4 = (2 * Math.PI) / 3;
    return x === 0 ? 0 : x === 1 ? 1 : -Math.pow(2, 10 * x - 10) * Math.sin((x * 10 - 10.75) * c4);
};
const ElasticInOut = function (x: number) {
    const c5 = (2 * Math.PI) / 4.5;
    return x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? -(Math.pow(2, 20 * x - 10) * Math.sin((20 * x - 11.125) * c5)) / 2 : (Math.pow(2, -20 * x + 10) * Math.sin((20 * x - 11.125) * c5)) / 2 + 1;
};
const ElasticOut = function (x: number) {
    const c4 = (2 * Math.PI) / 3;
    return x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
};
const ElasticOutIn = ToOutIn(ElasticIn, ElasticOut);

const ExpoIn = function (x: number) {
    return x === 0 ? 0 : Math.pow(2, 10 * x - 10);
};
const ExpoOut = function (x: number) {
    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};
const ExpoInOut = function (x: number) {
    return x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
};
const ExpoOutIn = ToOutIn(ExpoIn, ExpoOut);

const CubicIn = function (x: number) {
    return x * x * x;
};
const CubicInOut = function (x: number) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const CubicOut = function (x: number) {
    return 1 - Math.pow(1 - x, 3);
};
const CubicOutIn = ToOutIn(CubicIn, CubicOut);

const QuadIn = function (x: number) {
    return x * x;
};
const QuadOut = function (x: number) {
    return 1 - (1 - x) * (1 - x);
};
const QuadInOut = function (x: number) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
};
const QuadOutIn = ToOutIn(QuadIn, QuadOut);

const QuartIn = function (x: number) {
    return x * x * x * x;
};
const QuartOut = function (x: number) {
    return 1 - Math.pow(1 - x, 4);
};
const QuartInOut = function (x: number) {
    return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};
const QuartOutIn = ToOutIn(QuartIn, QuartOut);

const QuintIn = function (x: number) {
    return x * x * x * x * x;
};
const QuintInOut = function (x: number) {
    return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
};
const QuintOut = function (x: number) {
    return 1 - Math.pow(1 - x, 5);
};
const QuintOutIn = ToOutIn(QuintIn, QuintOut);

const SineInOut = function (x: number) {
    return -(Math.cos(Math.PI * x) - 1) / 2;
};
const SineIn = function (x: number) {
    return 1 - Math.cos((x * Math.PI) / 2);
};
const SineOut = function (x: number) {
    return Math.sin((x * Math.PI) / 2);
};
const SineOutIn = ToOutIn(SineIn, SineOut);

const Linear = function (x: number) {
    return x;
};
const SnapPrevious = function () {
    return 0;
};
const SnapNext = function () {
    return 1;
};
const Toggle = function (x: number) {
    return x < 0.5 ? 0 : 1;
};

export const AllEasing = {
    BackIn,
    BackOut,
    BackInOut,
    BackOutIn,
    BounceIn,
    BounceOut,
    BounceInOut,
    BounceOutIn,
    CircIn,
    CircOut,
    CircInOut,
    CircOutIn,
    CubicIn,
    CubicOut,
    CubicInOut,
    CubicOutIn,
    ElasticIn,
    ElasticOut,
    ElasticInOut,
    ElasticOutIn,
    ExpoIn,
    ExpoOut,
    ExpoInOut,
    ExpoOutIn,
    QuadIn,
    QuadOut,
    QuadInOut,
    QuadOutIn,
    QuartIn,
    QuartOut,
    QuartInOut,
    QuartOutIn,
    QuintIn,
    QuintOut,
    QuintInOut,
    QuintOutIn,
    SineIn,
    SineOut,
    SineInOut,
    SineOutIn,
    SnapNext,
    SnapPrevious,
    Toggle,
    Linear,
};
export type EasingFunctionType = keyof typeof AllEasing;
export const Easing: { [key: string]: EasingFunctionType } = Object.fromEntries(Object.keys(AllEasing).map((name) => [name as string, name as EasingFunctionType]));
export const evaluate = (fn: EasingFunctionType, value: number) => {
    if (AllEasing[fn] === undefined) {
        console.warn(`Function ${fn} is not a valid easing function`);
        return value;
    }
    return AllEasing[fn](value);
};

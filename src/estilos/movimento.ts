// Tempos do Motion, espelho dos tokens de src/estilos/tokens.css (--dur-rapida, --dur-base, --curva-saida).
// O Motion não lê variável CSS, então os dois mudam juntos. Com menos movimento, o MotionConfig do App zera tudo.
export const dur = { rapida: 0.15, base: 0.25 } as const;
export const curvaSaida = [0.22, 1, 0.36, 1] as const;
export const molaSemQuique = { type: "spring", bounce: 0, duration: dur.base } as const;

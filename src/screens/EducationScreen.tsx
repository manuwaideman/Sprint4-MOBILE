import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { theme } from "../theme";
import Card from "../components/Card";

type Answer = { label: string; score: "C" | "M" | "A" };
type Question = { id: number; title: string; options: Answer[] };

const QUESTIONS: Question[] = [
  {
    id: 1,
    title: "Se seu investimento cair 5% em um mês, você…",
    options: [
      { label: "Aumenta a posição (oportunidade)", score: "A" },
      { label: "Mantém e observa o mercado", score: "M" },
      { label: "Vende para proteger o capital", score: "C" },
    ],
  },
  {
    id: 2,
    title: "Qual é o seu objetivo principal?",
    options: [
      { label: "Máximo crescimento no longo prazo", score: "A" },
      { label: "Equilíbrio entre risco e retorno", score: "M" },
      { label: "Preservar capital e previsibilidade", score: "C" },
    ],
  },
  {
    id: 3,
    title: "Como você se sente com volatilidade?",
    options: [
      { label: "Tranquilo(a): faz parte do jogo", score: "A" },
      { label: "Ok, desde que seja moderada", score: "M" },
      { label: "Me incomoda bastante", score: "C" },
    ],
  },
];

const RESULT_MAP = {
  C: {
    title: "Conservador(a)",
    desc:
      "Busca segurança e previsibilidade. Prefere renda fixa, liquidez e baixa oscilação.",
    mix: "70% RF • 20% FII • 10% Ações/Exterior",
  },
  M: {
    title: "Moderado(a)",
    desc:
      "Equilibra risco e retorno. Confortável com alguma volatilidade para buscar ganhos.",
    mix: "50% RF • 25% FII • 25% Ações/Exterior",
  },
  A: {
    title: "Agressivo(a)",
    desc:
      "Foca crescimento no longo prazo e aceita maior volatilidade no curto prazo.",
    mix: "25% RF • 25% FII • 50% Ações/Exterior",
  },
};

export default function EducationScreen() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Array<Answer | null>>(
    Array(QUESTIONS.length).fill(null)
  );

  const finished = useMemo(
    () => answers.every((a) => a !== null),
    [answers]
  );

  const result = useMemo(() => {
    if (!finished) return null;
    const tally = { C: 0, M: 0, A: 0 } as Record<"C" | "M" | "A", number>;
    answers.forEach((a) => { if (a) tally[a.score]++; });
    const winner = (Object.keys(tally) as Array<"C" | "M" | "A">).reduce((acc, k) =>
      tally[k] > tally[acc] ? k : acc
    , "M");
    return RESULT_MAP[winner];
  }, [finished, answers]);

  function choose(opt: Answer) {
    const next = [...answers];
    next[current] = opt;
    setAnswers(next);
    if (current < QUESTIONS.length - 1) setCurrent((c) => c + 1);
  }

  function reset() {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setCurrent(0);
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg, padding: theme.space(2) }}>
      <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: "700", marginBottom: theme.space(2) }}>
        Educação
      </Text>

      {!finished ? (
        <Card>
          <Text style={{ color: theme.colors.subtext, marginBottom: 8 }}>
            Descubra seu perfil de investidor
          </Text>

          <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700", marginBottom: 12 }}>
            {QUESTIONS[current].title}
          </Text>

          {QUESTIONS[current].options.map((opt, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => choose(opt)}
              style={{
                padding: 14,
                borderRadius: theme.radii.md,
                borderWidth: 1,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.card,
                marginBottom: 10,
              }}
            >
              <Text style={{ color: theme.colors.text }}>{opt.label}</Text>
            </TouchableOpacity>
          ))}

          <Text style={{ color: theme.colors.subtext, marginTop: 8 }}>
            {current + 1} / {QUESTIONS.length}
          </Text>
        </Card>
      ) : (
        <Card>
          <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: "800" }}>
            Seu perfil: {result?.title}
          </Text>

          <View style={{ height: 8 }} />

          <Text style={{ color: theme.colors.subtext }}>{result?.desc}</Text>

          <View style={{ height: 12 }} />

          <Text style={{ color: theme.colors.text, fontWeight: "700" }}>
            Sugestão de alocação (demo)
          </Text>
          <Text style={{ color: theme.colors.subtext }}>{result?.mix}</Text>

          <TouchableOpacity
            onPress={reset}
            style={{
              marginTop: theme.space(2),
              backgroundColor: theme.colors.primary,
              padding: 14,
              borderRadius: theme.radii.pill,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#000", fontWeight: "800" }}>Refazer quiz</Text>
          </TouchableOpacity>
        </Card>
      )}
    </View>
  );
}
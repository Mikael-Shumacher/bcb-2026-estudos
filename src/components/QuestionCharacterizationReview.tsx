import React, { useCallback, useMemo, useState } from 'react';
import { CheckCircle2, RefreshCw, Save, X } from 'lucide-react';
import type { SubjectId } from '../types';
import {
  getUncharacterizedQuestions,
  type ClassificationSuggestion,
} from '../services/questionClassifier';
import { QuestionText } from './FormattedText';

interface QuestionCharacterizationReviewProps {
  questions: {
    id: string;
    statement: string;
    explanation?: string;
    topicId: string;
    subjectId: SubjectId;
  }[];
  validTopicIds: Set<string>;
  allSubjects: { id: SubjectId; name: string; topics: { id: string; code: string; title: string }[] }[];
  onSaveCharacterization: (questionId: string, subjectId: SubjectId, topicId: string) => void;
}

interface PendingCharacterization {
  questionId: string;
  subjectId: SubjectId;
  topicId: string;
}

export const QuestionCharacterizationReview: React.FC<QuestionCharacterizationReviewProps> = ({
  questions,
  validTopicIds,
  allSubjects,
  onSaveCharacterization,
}) => {
  const [pending, setPending] = useState<Record<string, PendingCharacterization>>({});
  const [savedCount, setSavedCount] = useState(0);

  const uncharacterized = useMemo(
    () =>
      getUncharacterizedQuestions(questions, validTopicIds, allSubjects).map((item) => ({
        ...item,
        current: pending[item.question.id] ?? {
          questionId: item.question.id,
          subjectId: item.suggestion.subjectId,
          topicId: item.suggestion.topicId,
        },
      })),
    [questions, validTopicIds, allSubjects, pending]
  );

  const handleSelectSubject = useCallback(
    (questionId: string, subjectId: SubjectId) => {
      setPending((prev) => {
        const cur = prev[questionId];
        const next = { ...cur, subjectId };
        return { ...prev, [questionId]: next };
      });
    },
    []
  );

  const handleSelectTopic = useCallback(
    (questionId: string, topicId: string) => {
      setPending((prev) => {
        const cur = prev[questionId];
        const next = { ...cur, topicId };
        return { ...prev, [questionId]: next };
      });
    },
    []
  );

  const handleSave = useCallback(
    (questionId: string) => {
      const cur = pending[questionId];
      if (!cur) return;
      onSaveCharacterization(cur.questionId, cur.subjectId, cur.topicId);
      setPending((prev) => {
        const next = { ...prev };
        delete next[questionId];
        return next;
      });
      setSavedCount((c) => c + 1);
    },
    [pending, onSaveCharacterization]
  );

  const handleAcceptSuggestion = useCallback(
    (questionId: string, suggestion: ClassificationSuggestion) => {
      setPending((prev) => ({
        ...prev,
        [questionId]: {
          questionId,
          subjectId: suggestion.subjectId,
          topicId: suggestion.topicId,
        },
      }));
    },
    []
  );

  const handleReset = useCallback((questionId: string) => {
    setPending((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  if (uncharacterized.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 32, color: 'var(--muted)' }}>
        <CheckCircle2 size={32} strokeWidth={2.5} style={{ color: 'var(--success)', marginBottom: 10 }} />
        <h3 style={{ marginBottom: 6, color: 'var(--text)' }}>Todas as questoes estao caracterizadas</h3>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          Nenhuma questao pendente de classificacao de disciplina/topico.
        </p>
      </div>
    );
  }

  return (
    <div className="view-stack">
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h2 className="section-h2">Classificar Questoes Nao Caracterizadas</h2>
            <p className="page-sub">
              {uncharacterized.length} questao(oes) sem disciplina/topico definidos. Revise e salve a sugerencia da IA.
            </p>
          </div>
          <span className="pill" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent-ink)' }}>
            {savedCount} salvas
          </span>
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          {uncharacterized.map((item) => {
            const { question, suggestion } = item;
            const cur = pending[question.id] ?? suggestion;
            const subjectOptions = allSubjects.map((s) => ({ id: s.id, name: s.name }));
            const topicOptions = allSubjects.find((s) => s.id === cur.subjectId)?.topics ?? [];

            return (
              <div
                key={question.id}
                className="card"
                style={{ padding: 14, gap: 10, borderLeft: `4px solid color-mix(in srgb, var(--brand) 40%, transparent)` }}
              >
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Questao {question.id}
                </div>

                <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text)', marginBottom: 6 }}>
                  <QuestionText text={question.statement.length > 300 ? question.statement.slice(0, 300) + '...' : question.statement} />
                </div>

                {question.explanation && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontStyle: 'italic', marginBottom: 8 }}>
                    {question.explanation.slice(0, 200)}...
                  </div>
                )}

                <div style={{ display: 'grid', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                      Disciplina:
                    </label>
                    <select
                      className="select"
                      value={cur.subjectId}
                      onChange={(e) => handleSelectSubject(question.id, e.target.value as SubjectId)}
                      style={{ width: '100%', maxWidth: 320, flex: '1 1 220px', minHeight: 36, fontSize: '0.85rem' }}
                    >
                      {subjectOptions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <span
                      className="tag"
                      style={{
                        background: 'color-mix(in srgb, var(--brand) 12%, transparent)',
                        color: 'var(--brand)',
                        fontSize: '0.7rem',
                        marginLeft: 8,
                      }}
                    >
                      IA sugere: {suggestion.subjectName} ({Math.round(suggestion.confidence * 100)}%)
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                      Topico:
                    </label>
                    <select
                      className="select"
                      value={cur.topicId}
                      onChange={(e) => handleSelectTopic(question.id, e.target.value)}
                      style={{ width: '100%', maxWidth: 380, flex: '1 1 260px', minHeight: 36, fontSize: '0.85rem' }}
                    >
                      {topicOptions.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.code ? t.code + ' - ' + t.title : t.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleSave(question.id)}
                      disabled={cur.subjectId === suggestion.subjectId && cur.topicId === suggestion.topicId}
                    >
                      <Save size={14} /> Salvar classificacao
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => handleAcceptSuggestion(question.id, suggestion)}
                    >
                      <RefreshCw size={14} /> Usar sugere da IA
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => handleReset(question.id)}
                    >
                      <X size={14} /> Ignorar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

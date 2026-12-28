import React, { useState } from 'react';
import { CheckSquare, ExternalLink, MapPin, Shield } from 'lucide-react';
import { SubjectId, TopicProgress, UserStudyState } from '../types';
import { EXAM_METADATA, SUBJECTS } from '../data/syllabus';

interface EditalViewProps {
  state: UserStudyState;
  onUpdateTopic: (topicId: string, patch: Partial<TopicProgress>) => void;
  onGoToQuestions: (subjectId: SubjectId) => void;
}

export const EditalView: React.FC<EditalViewProps> = ({
  state,
  onUpdateTopic,
  onGoToQuestions,
}) => {
  const [expandedSubj, setExpandedSubj] = useState<SubjectId | 'all'>('all');

  const totalTopics = SUBJECTS.reduce((acc, s) => acc + s.topics.length, 0);
  const theoryCount = Object.values(state.topicProgress).filter((t) => t.theoryDone).length;
  const reviewCount = Object.values(state.topicProgress).filter((t) => t.reviewDone).length;
  const practiceCount = Object.values(state.topicProgress).filter((t) => t.practiceDone).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Resumo Oficial do Edital 02/2026 */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ margin: '0 0 4px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckSquare size={20} color="var(--brand)" /> Edital Verticalizado — BCB nº 02/2026 (Anexo I)
            </h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              Acompanhe Teoria, Revisão e Prática em todos os {totalTopics} blocos programáticos das 10 disciplinas.
            </div>
          </div>
          <a href={EXAM_METADATA.portalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
            <ExternalLink size={14} /> Página Oficial FGV
          </a>
        </div>

        <div className="grid-3">
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Teoria Estudada</div>
            <div style={{ fontWeight: 800, fontSize: '1.2rem' }} className="tabular">
              {theoryCount}/{totalTopics} ({Math.round((theoryCount / totalTopics) * 100)}%)
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Revisões Feitas</div>
            <div style={{ fontWeight: 800, fontSize: '1.2rem' }} className="tabular">
              {reviewCount}/{totalTopics} ({Math.round((reviewCount / totalTopics) * 100)}%)
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Questões Praticadas</div>
            <div style={{ fontWeight: 800, fontSize: '1.2rem' }} className="tabular">
              {practiceCount}/{totalTopics} ({Math.round((practiceCount / totalTopics) * 100)}%)
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', fontSize: '0.82rem' }}>
          <span className="tag"><MapPin size={12} /> Lotações (Anexo IV): {EXAM_METADATA.lotacoes.join(' • ')}</span>
          <span className="tag"><Shield size={12} /> 3ª Fase: Sindicância de Vida Pregressa (Deseg/BCB)</span>
        </div>

        <div>
          <select
            className="select"
            style={{ maxWidth: 380 }}
            value={expandedSubj}
            onChange={(e) => setExpandedSubj(e.target.value as SubjectId | 'all')}
            aria-label="Filtrar edital por disciplina"
          >
            <option value="all">Mostrar todas as 10 disciplinas</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Disciplinas e Tópicos */}
      {SUBJECTS.filter((s) => expandedSubj === 'all' || s.id === expandedSubj).map((subj) => {
        const doneInSubj = subj.topics.filter((t) => {
          const p = state.topicProgress[t.id];
          return p && (p.theoryDone || p.practiceDone);
        }).length;

        return (
          <section key={subj.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                  <span className="tag" style={{ background: `color-mix(in srgb, ${subj.color} 15%, transparent)`, color: subj.color }}>
                    {subj.module === 'gerais' ? 'Conhecimentos Gerais' : 'Conhecimentos Específicos'}
                  </span>
                  <span className="tag">{subj.examQuestions} questões • peso {subj.weight.toFixed(1)} ({subj.maxPoints} pts)</span>
                  <span className="tag">{doneInSubj}/{subj.topics.length} iniciados</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>{subj.name}</h2>
              </div>
              <button type="button" className="btn btn-sm" onClick={() => onGoToQuestions(subj.id)}>
                Resolver Questões
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {subj.topics.map((topic) => {
                const tp: TopicProgress = state.topicProgress[topic.id] ?? {
                  theoryDone: false,
                  reviewDone: false,
                  practiceDone: false,
                  notes: '',
                  updatedAt: 0,
                };
                return (
                  <div
                    key={topic.id}
                    style={{
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      padding: '12px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                      <div style={{ flex: '1 1 320px' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                          <span style={{ color: 'var(--brand)' }}>[{topic.code}]</span> {topic.title}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 2 }}>
                          {topic.details}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', fontSize: '0.84rem', fontWeight: 600 }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={tp.theoryDone}
                            onChange={(e) => onUpdateTopic(topic.id, { theoryDone: e.target.checked })}
                          />
                          Teoria
                        </label>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={tp.reviewDone}
                            onChange={(e) => onUpdateTopic(topic.id, { reviewDone: e.target.checked })}
                          />
                          Revisão
                        </label>
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={tp.practiceDone}
                            onChange={(e) => onUpdateTopic(topic.id, { practiceDone: e.target.checked })}
                          />
                          Questões
                        </label>
                      </div>
                    </div>

                    <input
                      type="text"
                      className="input"
                      style={{ fontSize: '0.82rem', padding: '7px 10px' }}
                      placeholder="Anotação rápida ou ponto de revisão deste tópico..."
                      value={tp.notes}
                      onChange={(e) => onUpdateTopic(topic.id, { notes: e.target.value })}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};

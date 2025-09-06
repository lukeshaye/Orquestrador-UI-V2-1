import { useState } from 'react';
import { useWorkflowStore } from '@/react-app/store/workflow';
import { WorkflowType, CreateTaskSchema } from '@/shared/types';
import WorkflowSelector from '@/react-app/components/WorkflowSelector';
import { Plus, FileUp, History } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function Home() {
  const navigate = useNavigate();
  const { sessions, createSession } = useWorkflowStore();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowType | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    objective: '',
    targetCode: '',
    contextCode: '',
    knowledgeBase: ''
  });

  const handleCreateSession = () => {
    if (!selectedWorkflow) return;

    try {
      const validatedData = CreateTaskSchema.parse({
        workflowType: selectedWorkflow,
        ...formData
      });

      createSession(validatedData);
      navigate('/workflow');
    } catch (error) {
      console.error('Validation error:', error);
      // TODO: Add proper error handling
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/markdown') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setFormData(prev => ({ ...prev, knowledgeBase: content }));
      };
      reader.readAsText(file);
    }
  };

  const recentSessions = sessions.slice(-5).reverse();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Orquestrador UI V2
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sua central de comando para desenvolvimento assistido por IA.
            Transforme tarefas complexas em colaboração estruturada.
          </p>
        </div>

        {!showCreateForm ? (
          <div className="space-y-8">
            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                <Plus className="w-5 h-5" />
                <span>Nova Tarefa</span>
              </button>
            </div>

            {/* Recent Sessions */}
            {recentSessions.length > 0 && (
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center space-x-2 mb-6">
                  <History className="w-5 h-5 text-gray-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Sessões Recentes</h2>
                </div>
                
                <div className="grid gap-4">
                  {recentSessions.map((session) => (
                    <div
                      key={session.id}
                      onClick={() => {
                        useWorkflowStore.getState().setCurrentSession(session);
                        navigate('/workflow');
                      }}
                      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {session.title}
                          </h3>
                          <p className="text-gray-600 mb-3 line-clamp-2">
                            {session.objective}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="capitalize">{session.workflowType.replace('_', ' ')}</span>
                            <span>•</span>
                            <span>{new Date(session.updatedAt).toLocaleDateString('pt-BR')}</span>
                            <span>•</span>
                            <span className={session.isCompleted ? 'text-green-600' : 'text-blue-600'}>
                              {session.isCompleted ? 'Concluída' : 'Em andamento'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex-shrink-0">
                          <div className={`w-3 h-3 rounded-full ${session.isCompleted ? 'bg-green-500' : 'bg-blue-500'}`} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
            {!selectedWorkflow ? (
              <WorkflowSelector
                selectedWorkflow={selectedWorkflow}
                onSelectWorkflow={setSelectedWorkflow}
              />
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Configurar Nova Tarefa
                  </h2>
                  <button
                    onClick={() => {
                      setSelectedWorkflow(null);
                      setFormData({ title: '', objective: '', targetCode: '', contextCode: '', knowledgeBase: '' });
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Voltar
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Título da Tarefa *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Ex: Refatorar componente de autenticação"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Objetivo da Tarefa *
                    </label>
                    <textarea
                      value={formData.objective}
                      onChange={(e) => setFormData(prev => ({ ...prev, objective: e.target.value }))}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Descreva o que você quer alcançar com esta tarefa..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Código Alvo
                    </label>
                    <textarea
                      value={formData.targetCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, targetCode: e.target.value }))}
                      rows={8}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                      placeholder="Cole aqui o código que será analisado/modificado..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Código de Contexto Adicional
                    </label>
                    <textarea
                      value={formData.contextCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, contextCode: e.target.value }))}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                      placeholder="Cole aqui códigos relacionados que podem ajudar no contexto..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Base de Conhecimento
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input
                          type="file"
                          accept=".md"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="knowledge-file"
                        />
                        <label
                          htmlFor="knowledge-file"
                          className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
                        >
                          <FileUp className="w-4 h-4" />
                          <span className="text-sm">Carregar arquivo .md</span>
                        </label>
                      </div>
                      <textarea
                        value={formData.knowledgeBase}
                        onChange={(e) => setFormData(prev => ({ ...prev, knowledgeBase: e.target.value }))}
                        rows={6}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Cole aqui logs de falhas, lições aprendidas ou contexto adicional..."
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleCreateSession}
                    disabled={!formData.title.trim() || !formData.objective.trim()}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-md"
                  >
                    Iniciar Tarefa
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

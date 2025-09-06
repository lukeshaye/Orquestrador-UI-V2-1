import { useState } from 'react';
import { useWorkflowStore } from '@/react-app/store/workflow';
import CodeEditor from './CodeEditor';
import { Play, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export default function ValidationPhase() {
  const { currentSession, updateSession, completeStep, setCurrentPhase } = useWorkflowStore();
  const [validationResult, setValidationResult] = useState('');
  const [testsPassed, setTestsPassed] = useState<boolean | null>(null);
  const [validationNotes, setValidationNotes] = useState('');

  if (!currentSession) return null;

  const handleValidationComplete = () => {
    updateSession(currentSession.id, {
      validationResult: `${validationResult}\n\nNotas: ${validationNotes}`
    });
    
    completeStep('validation');
    setCurrentPhase('consolidation');
  };

  const handleBackToImplementation = () => {
    setCurrentPhase('implementation');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Fase de Validação Local
        </h2>
        <p className="text-gray-600 mb-4">
          Execute os testes e validações em seu ambiente local e registre os resultados.
        </p>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center space-x-2">
          <Play className="w-5 h-5" />
          <span>Instruções de Validação</span>
        </h3>
        <div className="space-y-3 text-blue-800">
          <p>1. <strong>Copie o código implementado</strong> para seu ambiente de desenvolvimento local</p>
          <p>2. <strong>Execute os testes</strong> automatizados (npm test, yarn test, etc.)</p>
          <p>3. <strong>Rode o linter</strong> para verificar a qualidade do código</p>
          <p>4. <strong>Teste a funcionalidade</strong> manualmente se necessário</p>
          <p>5. <strong>Registre os resultados</strong> na área abaixo</p>
        </div>
      </div>

      {/* Code Files Display */}
      {currentSession.codeFiles.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Arquivos para Validação
          </h3>
          {currentSession.codeFiles.map((file, index) => (
            <div key={index} className="mb-4">
              <h4 className="text-md font-medium text-gray-700 mb-2">
                {file.path} {file.isNew && <span className="text-green-600 text-sm">(novo)</span>}
              </h4>
              <CodeEditor
                value={file.content}
                readOnly
                showCopyButton
                height="200px"
              />
            </div>
          ))}
        </div>
      )}

      {/* Validation Results */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Resultados da Validação
        </h3>
        
        {/* Test Status */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status dos Testes
          </label>
          <div className="flex space-x-4">
            <button
              onClick={() => setTestsPassed(true)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
                testsPassed === true 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>Testes Passaram</span>
            </button>
            
            <button
              onClick={() => setTestsPassed(false)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
                testsPassed === false 
                  ? 'bg-red-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <XCircle className="w-4 h-4" />
              <span>Testes Falharam</span>
            </button>
            
            <button
              onClick={() => setTestsPassed(null)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
                testsPassed === null 
                  ? 'bg-yellow-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Não Testado</span>
            </button>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Saída dos Testes e Linters
          </label>
          <CodeEditor
            value={validationResult}
            onChange={setValidationResult}
            language="shell"
            placeholder="Cole aqui a saída dos testes, linters e outras validações..."
            height="200px"
          />
        </div>

        {/* Validation Notes */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notas da Validação
          </label>
          <textarea
            value={validationNotes}
            onChange={(e) => setValidationNotes(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Adicione observações sobre a validação, problemas encontrados, etc..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleBackToImplementation}
            className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md"
          >
            Voltar para Implementação
          </button>
          
          <button
            onClick={handleValidationComplete}
            disabled={!validationResult.trim()}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white rounded-md"
          >
            Finalizar Validação
          </button>
        </div>
      </div>
    </div>
  );
}

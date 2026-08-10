import React, { useState } from 'react';
import { aiService } from '../../services/aiService';
import { Bot, Send, Sparkles, Activity, PieChart, ShieldAlert } from 'lucide-react';
import './DepartmentAi.css';

export const DepartmentAi = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('✨ **Department AI Engine Ready**:\nAsk me for real-time workload audit, employee distribution, leave forecasts, or department budget insights.');
  const [loading, setLoading] = useState(false);

  const handleQuery = async (queryText = prompt) => {
    if (!queryText.trim()) return;
    setLoading(true);
    try {
      const res = await aiService.queryAi(queryText, 'department-analytics');
      setResponse(res.response);
    } catch (err) {
      setResponse('❌ Unable to process query at this moment.');
    } finally {
      setLoading(false);
      setPrompt('');
    }
  };

  return (
    <div className="ai-card">
      <div className="ai-header">
        <div className="ai-icon-badge">
          <Bot size={24} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Department AI Assistant <Sparkles size={16} style={{ color: 'var(--accent-amber)' }} />
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Intelligent workload, staff distribution & decision support</p>
        </div>
      </div>

      <div className="ai-chips">
        <button className="chip-btn" onClick={() => handleQuery('Analyze workload balance across departments')}>
          ⚡ Workload Audit
        </button>
        <button className="chip-btn" onClick={() => handleQuery('Department headcount and employee distribution')}>
          👥 Department Headcount
        </button>
        <button className="chip-btn" onClick={() => handleQuery('Attendance rate and leave forecast for next week')}>
          📅 Leave Forecast
        </button>
        <button className="chip-btn" onClick={() => handleQuery('Financial budget and payroll analytics')}>
          💰 Payroll Analytics
        </button>
      </div>

      <div className="ai-response-box">
        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-500)' }}>
            <Activity className="animate-spin" size={18} /> Processing AI Query...
          </div>
        ) : (
          <div style={{ whiteSpace: 'pre-line' }}>{response}</div>
        )}
      </div>

      <form className="ai-input-group" onSubmit={(e) => { e.preventDefault(); handleQuery(); }}>
        <input 
          type="text" 
          className="ai-input" 
          placeholder="Ask Department AI anything (e.g., 'What is our software engineering workload?')..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button type="submit" className="ai-submit-btn" disabled={loading}>
          <Send size={16} /> Send
        </button>
      </form>
    </div>
  );
};

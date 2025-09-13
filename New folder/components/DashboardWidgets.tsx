import React from 'react';
import { Message, AIState } from '../types';
import SystemInfoWidget from './widgets/SystemInfoWidget';
import UsageWidget from './widgets/UsageWidget';
import AudioVisualizerWidget from './widgets/AudioVisualizerWidget';
import ChatWidget from './widgets/ChatWidget';
import SystemInternalsWidget from './widgets/SystemInternalsWidget';

interface DashboardWidgetsProps {
  messages: Message[];
  aiState: AIState;
}

const DashboardWidgets: React.FC<DashboardWidgetsProps> = ({ messages, aiState }) => {
  return (
    <aside className="w-80 h-full bg-[var(--bg-secondary)]/50 backdrop-blur-sm p-4 flex flex-col gap-4 border-l border-[var(--border-primary)] overflow-y-auto">
      <SystemInfoWidget />
      <UsageWidget />
      <SystemInternalsWidget />
      <AudioVisualizerWidget aiState={aiState} />
      <ChatWidget messages={messages} />
    </aside>
  );
};

export default DashboardWidgets;
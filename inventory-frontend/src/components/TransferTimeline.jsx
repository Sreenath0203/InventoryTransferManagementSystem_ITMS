import React from 'react';
import { getStatusInfo } from '../utils/transferUtils';

// Timeline steps for the transfer workflow
const TIMELINE_STEPS = [
  { status: 'REQUESTED',  icon: 'add_circle',    label: 'Requested' },
  { status: 'APPROVED',   icon: 'thumb_up',      label: 'Approved' },
  { status: 'IN_TRANSIT', icon: 'local_shipping',label: 'In Transit' },
  { status: 'RECEIVED',   icon: 'inbox',         label: 'Received' },
  { status: 'COMPLETED',  icon: 'check_circle',  label: 'Completed' },
];

const TERMINAL_STATUSES = {
  CANCELLED: { icon: 'cancel',    label: 'Cancelled' },
  REJECTED:  { icon: 'block',     label: 'Rejected' },
  FAILED:    { icon: 'error',     label: 'Failed' },
};

const STATUS_ORDER = ['REQUESTED', 'PENDING', 'APPROVED', 'IN_TRANSIT', 'RECEIVED', 'COMPLETED'];

function getStepState(stepStatus, currentStatus) {
  const isTerminal = ['CANCELLED', 'REJECTED', 'FAILED'].includes(currentStatus);
  const currentIdx = STATUS_ORDER.indexOf(currentStatus);
  const stepIdx = STATUS_ORDER.indexOf(stepStatus);

  if (isTerminal) {
    if (stepIdx < STATUS_ORDER.indexOf(currentStatus === 'CANCELLED' ? 'CANCELLED' : 'REQUESTED')) {
      return 'completed';
    }
    return 'pending';
  }

  if (currentIdx < 0) return 'pending';
  if (stepIdx < currentIdx) return 'completed';
  if (stepIdx === currentIdx) return 'active';
  return 'pending';
}

export default function TransferTimeline({ currentStatus }) {
  const isTerminal = ['CANCELLED', 'REJECTED', 'FAILED'].includes(currentStatus?.toUpperCase());
  const terminal = TERMINAL_STATUSES[currentStatus?.toUpperCase()];

  return (
    <div className="timeline">
      {TIMELINE_STEPS.map((step) => {
        const state = getStepState(step.status, currentStatus?.toUpperCase());
        return (
          <div key={step.status} className="timeline-item">
            <div className={`timeline-dot ${state}`}>
              <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '12px' }}>
                {state === 'completed' ? 'check' : step.icon}
              </span>
            </div>
            <div className="timeline-content">
              <div className="timeline-label" style={{ opacity: state === 'pending' ? 0.5 : 1 }}>
                {step.label}
              </div>
              {state === 'active' && (
                <div className="timeline-time">Current status</div>
              )}
              {state === 'completed' && (
                <div className="timeline-time">Completed</div>
              )}
            </div>
          </div>
        );
      })}

      {/* Terminal state shown at end if not completed */}
      {isTerminal && terminal && (
        <div className="timeline-item">
          <div className={`timeline-dot ${currentStatus?.toLowerCase()}`}>
            <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '12px' }}>
              {terminal.icon}
            </span>
          </div>
          <div className="timeline-content">
            <div className="timeline-label">{terminal.label}</div>
            <div className="timeline-time">Current status</div>
          </div>
        </div>
      )}
    </div>
  );
}

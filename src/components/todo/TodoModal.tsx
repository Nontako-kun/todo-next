'use client';

import type { Todo } from '@/types/todo';
import { Modal } from '@/components/ui/Modal';
import { TodoForm } from './TodoForm';

interface TodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  editTodo?: Todo;
}

export function TodoModal({ isOpen, onClose, editTodo }: TodoModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editTodo ? 'タスクを編集' : '新しいタスク'}
    >
      <TodoForm
        initial={editTodo}
        onSubmit={onClose}
        onCancel={onClose}
      />
    </Modal>
  );
}

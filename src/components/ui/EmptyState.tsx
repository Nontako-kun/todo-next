interface EmptyStateProps {
  hasFilter: boolean;
  onAddTodo: () => void;
  onResetFilter: () => void;
}

export function EmptyState({ hasFilter, onAddTodo, onResetFilter }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 mb-4 rounded-full bg-indigo-50 flex items-center justify-center">
        {hasFilter ? (
          <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        ) : (
          <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        )}
      </div>
      <h3 className="text-base font-medium text-gray-900 mb-1">
        {hasFilter ? '該当するタスクがありません' : 'タスクがありません'}
      </h3>
      <p className="text-sm text-gray-500 mb-5">
        {hasFilter
          ? 'フィルターを変更するか、新しいタスクを追加してください。'
          : '最初のタスクを追加して始めましょう。'}
      </p>
      {hasFilter ? (
        <button
          onClick={onResetFilter}
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          フィルターをリセット
        </button>
      ) : (
        <button
          onClick={onAddTodo}
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          タスクを追加する
        </button>
      )}
    </div>
  );
}

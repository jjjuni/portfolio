import type { PointerEvent } from "react";

export default function WindowTitleBar({
  title,
  onMoveStart,
  onClose,
  onMinimize,
  onMaximize,
}: {
  title: string | null;
  onMoveStart: (e: PointerEvent<HTMLDivElement>) => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
}) {
  const lights = [
    {
      label: "닫기",
      color: "bg-[#FF5C60]",
      onClick: onClose,
    },
    {
      label: "최소화",
      color: "bg-[#FAC800]",
      onClick: onMinimize,
    },
    {
      label: "확대/축소",
      color: "bg-[#35C759]",
      onClick: onMaximize,
    },
  ];

  return (
    <div
      className="
              flex h-9
              items-center gap-2
             border-b border-border rounded-t-xl
              px-3
              sticky
              top-0
              cursor-grabbing
            "
      style={{ touchAction: "none" }}
      onPointerDown={onMoveStart}
      onDoubleClick={onMaximize}
    >
      <div className="flex items-center gap-2 px-1">
        {lights.map(({ label, color, onClick }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onPointerDown={(e) => e.stopPropagation()}
            onDoubleClick={(e) => e.stopPropagation()}
            onClick={onClick}
            className={`${color} h-3 w-3 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-text-primary`}
          />
        ))}
      </div>
      <div className="text-sm text-gray-900">{title}</div>
    </div>
  );
}

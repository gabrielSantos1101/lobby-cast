import { Pencil } from "lucide-react";
import { useState } from "react";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "#/components/ui/tooltip";
import { getViewerName, setViewerName } from "#/lib/presence";

export function ViewerNameField({ className }: { className?: string }) {
	const [name, setName] = useState(() => getViewerName());
	const [editing, setEditing] = useState(false);

	const save = () => {
		const clean = setViewerName(name);
		setName(clean);
		setEditing(false);
	};

	if (editing) {
		return (
			<input
				value={name}
				onChange={(e) => setName(e.target.value)}
				onBlur={save}
				onKeyDown={(e) => {
					if (e.key === "Enter") save();
				}}
				maxLength={24}
				placeholder="Seu nome"
				className="w-32 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-white outline-none focus:border-emerald-500"
			/>
		);
	}

	return (
		<Tooltip>
			<TooltipTrigger
				type="button"
				onClick={() => setEditing(true)}
				className={`flex items-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-xs text-zinc-300 hover:border-zinc-600 focus-visible:outline-none focus-visible:border-emerald-500 ${className ?? ""}`}
			>
				<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
				<span className="truncate max-w-28">{name}</span>
				<Pencil size={12} className="text-zinc-500 shrink-0" />
			</TooltipTrigger>
			<TooltipContent>Clique para editar seu nome</TooltipContent>
		</Tooltip>
	);
}
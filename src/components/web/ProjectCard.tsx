import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Button } from "../ui/Button";
import { Card, CardContent, CardHeader } from "../ui/Card";

export default function ProjectCard() {
    return (
        <Card className="w-[300px] rounded-lg overflow-hidden border p-0">
            <CardHeader className="relative h-[170px] bg-[#B8B3A8] flex items-center justify-center px-5 rounded-t-md rounded-b-0">
                <span className="absolute top-3.5 left-3.5 text-[10px] font-medium tracking-wide bg-white px-2.5 py-1 rounded-md">
                REACT
                </span>
                <div className="w-full bg-white rounded-xl border border-slate-100 p-3">
                    <div className="h-3.5 bg-slate-100 rounded mb-2" />
                    <p className="text-[9px] text-slate-500 font-medium mb-1.5">Atlas · Posts to ship</p>
                    {[
                        { color: "#94a3b8", tags: ["Go live", "Redo"], tagColors: ["slate", "yellow"] },
                        { color: "#86efac", tags: ["Active", "Edit"], tagColors: ["green", "slate"] },
                        { color: "#f87171", tags: ["Draft", "Redo"],  tagColors: ["red", "yellow"] },
                    ].map((row, i) => (
                        <div key={i} className="flex items-center gap-2 py-1 border-t border-slate-100">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: row.color }} />
                        <div className="flex-1 h-1.5 rounded bg-slate-100" />
                        {row.tags.map((t) => (
                            <span key={t} className="text-[7px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">{t}</span>
                        ))}
                        </div>
                    ))}
                </div>
            </CardHeader>
            <CardContent className="px-3 py-3">
                <div className="flex items-center justify-between">
                    <h1 className="font-bold text-xl">Project Title</h1>
                    <div className="flex gap-1">
                        <Smartphone size={20} />
                        <Tablet size={20} />
                        <Monitor size={20} />
                    </div>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3.5">
                        Intelligent productivity suite that automatically prioritizes your workflow and surfaces what matters most.
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t">
                        <p className="text-muted-foreground text-sm font-semibold">25 March, 2026</p>
                        <Button>View Project</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
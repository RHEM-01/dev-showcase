import ProjectCard from "../components/web/ProjectCard";

export default function Home() {
    return (
        <div className="max-w-screen-xl mx-auto px-6">
            <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(300px,1fr))] px-6">
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
                <ProjectCard />
            </div>
        </div>
    )
}